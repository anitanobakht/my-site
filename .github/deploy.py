"""Upload the site over FTP. Reconnects when the host drops the connection and
sends only files that changed since the last upload."""
import ftplib, hashlib, io, json, os, pathlib, time

BASE = "/anitanobakht.cv"
ROOT = BASE + "/htdocs"
STATE = ROOT + "/.deploy-state.json"          # names and checksums of the public files
SKIP = {".git", ".github", "README.md", "CNAME", ".nojekyll"}
ftp = None
made = set()


def connect():
    global ftp
    ftp = ftplib.FTP(os.environ["FTP_SERVER"], timeout=45)
    ftp.login(os.environ["FTP_USERNAME"], os.environ["FTP_PASSWORD"])


def retry(fn):
    global ftp
    for attempt in range(8):
        try:
            if ftp is None:
                connect()
            return fn()
        except (OSError, EOFError, ftplib.Error) as e:
            print(f"  problem: {type(e).__name__}: {e}; retrying", flush=True)
            try:
                ftp and ftp.close()
            except Exception:
                pass
            ftp = None
            time.sleep(3 * (attempt + 1))
    raise SystemExit("Upload failed: the FTP server kept dropping the connection")


def read_state():
    buf = io.BytesIO()
    try:
        ftp.retrbinary("RETR " + STATE, buf.write)
    except ftplib.error_perm as e:
        print("No earlier upload record:", e, flush=True)
        return {}
    try:
        return json.loads(buf.getvalue())
    except ValueError:
        return {}


def save():
    # The host sometimes keeps an empty file, so read the record back
    data = json.dumps(state).encode()

    def go():
        ftp.storbinary("STOR " + STATE, io.BytesIO(data))
        for _ in range(4):
            buf = io.BytesIO()
            ftp.retrbinary("RETR " + STATE, buf.write)
            if buf.getvalue() == data:
                return
            time.sleep(1.5)
        raise OSError("upload record was not stored")
    retry(go)


def mkdirs(path):
    parts = path.split("/")[:-1]
    for i in range(1, len(parts) + 1):
        d = "/".join(parts[:i])
        if d in made:
            continue

        def mk():
            try:
                ftp.mkd(f"{ROOT}/{d}")
            except ftplib.error_perm:
                pass                          # already there
        retry(mk)
        made.add(d)


def put(path, data):
    # The host recompresses images after upload, so their size may shrink.
    image = path.endswith((".webp", ".png", ".jpg", ".jpeg", ".gif"))

    def go():
        try:
            ftp.storbinary(f"STOR {ROOT}/{path}", io.BytesIO(data))
        except ftplib.error_perm:
            # A recompressed image can't be overwritten, only replaced.
            ftp.delete(f"{ROOT}/{path}")
            ftp.storbinary(f"STOR {ROOT}/{path}", io.BytesIO(data))
        for _ in range(4):
            ftp.voidcmd("TYPE I")
            size = ftp.size(f"{ROOT}/{path}")
            if size is None or size == len(data) or (image and size > 0):
                return
            time.sleep(1.5)
        raise OSError(f"{path}: sent {len(data)} bytes, server has {size}")
    retry(go)


def delete(path):
    def go():
        try:
            ftp.delete(f"{ROOT}/{path}")
        except ftplib.error_perm:
            pass                              # already gone
    retry(go)


local = {}
for f in sorted(pathlib.Path(".").rglob("*")):
    if f.is_file() and f.parts[0] not in SKIP:
        local[f.as_posix()] = f.read_bytes()

state = retry(read_state)
hashes = {p: hashlib.sha256(d).hexdigest() for p, d in local.items()}
todo = [p for p in local if state.get(p) != hashes[p]]
if state:
    todo.sort(key=lambda p: p.endswith(".html"))  # pages last, once their files exist
else:
    todo.sort(key=lambda p: p.startswith(("assets/media", "assets/fonts")))  # full resend: small files first
gone = [p for p in state if p not in local]
for old in (".ftp-deploy-sync-state.json", "style.css"):  # leftovers of the first test upload
    delete(old)
print(f"{len(state)} files in the earlier upload record")
print(f"{len(local)} files, {len(todo)} to upload, {len(gone)} to delete", flush=True)

for i, p in enumerate(todo, 1):
    mkdirs(p)
    put(p, local[p])
    state[p] = hashes[p]
    print(f"[{i}/{len(todo)}] {p}", flush=True)
    if i % 25 == 0:
        save()
for p in gone:
    delete(p)
    del state[p]
    print("deleted", p, flush=True)
save()


def fetch(path):
    buf = io.BytesIO()

    def go():
        buf.seek(0)
        buf.truncate()
        ftp.retrbinary(f"RETR {ROOT}/{path}", buf.write)
        return buf.getvalue()
    return retry(go)


# Videos must match byte for byte, or browsers refuse to play them
for p in local:
    if p.endswith(".mp4"):
        ok = fetch(p) == local[p]
        print("video", p, "ok" if ok else "DAMAGED, sending again", flush=True)
        if not ok:
            delete(p)
            put(p, local[p])
            if fetch(p) != local[p]:
                raise SystemExit(f"{p} is still damaged on the host")
print("Upload complete")
