"""The Library: everything this plugin has made on this machine, in one list.

Two sources: the Design Studio's own jobs (<EH>/studio_jobs/*) and every project folder a `studio.py build` ran in (remembered in
<EH>/library_dirs.json). Nothing is copied; files are listed where they are. The web app serves them by an id issued here, never by path."""
import glob, hashlib, json, os, time

def _eh():
    import studio as ST; return ST.EH

def _reg():
    return os.path.join(_eh(), 'library_dirs.json')

def scratch(d):
    """Throwaway folders (temp dirs, test and sample runs, the e2e showcase) are never projects."""
    import tempfile
    r = os.path.realpath(d); tmp = [os.path.realpath(x) for x in (tempfile.gettempdir(), '/tmp', '/private/tmp', '/var/folders', '/private/var/folders') if x]
    return any(r == t or r.startswith(t + os.sep) for t in tmp) or os.sep + '_work' + os.sep in r or os.sep + '_studio_home' in r

def register(work):
    work = os.path.abspath(work)
    if scratch(work): return
    try: cur = json.load(open(_reg(), encoding='utf-8'))
    except Exception: cur = []
    if work not in cur:
        os.makedirs(_eh(), exist_ok=True); open(_reg(), 'w', encoding='utf-8').write(json.dumps((cur + [work])[-200:]))

def _title(d):
    w = os.path.join(d, 'walk', 'walk.json')
    if os.path.isfile(w):
        try: return json.load(open(w, encoding='utf-8')).get('title') or os.path.basename(d)
        except Exception: pass
    try: m = json.load(open(os.path.join(d, 'story.json'), encoding='utf-8')).get('meta', {}); return m.get('title') or os.path.basename(d)
    except Exception: return os.path.basename(d)

KINDS = {'carousel': 'Carousel', 'image': 'Image', 'gif': 'GIF', 'reel': 'Reel', 'walkthrough': 'Walkthrough', 'post': 'Post'}

def _kinds(d):
    """{kind: [files]} for one project folder."""
    out = os.path.join(d, 'out'); k = {}
    g = lambda *p: sorted(glob.glob(os.path.join(*p)))
    pdf = g(out, '*.pdf'); pngs = g(out, 'carousel', '*.png'); cmt = g(out, '*comment.txt')
    if pdf or (pngs and len(pngs) > 1): k['carousel'] = pdf + pngs + cmt
    single = [f for f in g(d, '*.png')]
    if single and not k.get('carousel'): k['image'] = single
    elif single: k['image'] = single
    if g(out, '*.gif'): k['gif'] = g(out, '*.gif')
    walk = g(out, '*-walkthrough*')
    if walk: k['walkthrough'] = sorted(walk, key=lambda f: not f.endswith('.mp4'))
    reel = [f for f in g(out, '*.mp4') if '-walkthrough' not in f]
    if reel: k['reel'] = reel + g(out, '*.srt') + g(out, 'covers', '*-cover-*.png')
    post = g(out, '*post.txt') + g(out, '*post*.png')
    if post: k['post'] = post
    return k

def _dirs():
    jobs = glob.glob(os.path.join(_eh(), 'studio_jobs', '*'))
    try: reg = json.load(open(_reg(), encoding='utf-8'))
    except Exception: reg = []
    return [d for d in dict.fromkeys(jobs + reg) if os.path.isdir(d) and not scratch(d)]

def items():
    """Newest first. Each item: {id, kind, label, title, when, thumb, files:[{id,name,size}]}. `index` maps file id -> real path (for the server only)."""
    res, index = [], {}
    fid = lambda p: hashlib.sha1(os.path.abspath(p).encode()).hexdigest()[:16]
    for d in _dirs():
        for kind, files in _kinds(d).items():
            files = [f for f in files if os.path.isfile(f)]
            if not files: continue
            for f in files: index[fid(f)] = f
            thumbs = [f for f in files if f.lower().endswith(('.png', '.jpg', '.gif'))]
            res.append({'id': fid(d) + kind, 'kind': kind, 'label': KINDS[kind], 'title': _title(d), 'when': int(max(os.path.getmtime(f) for f in files)),
                        'thumb': fid(thumbs[0]) if thumbs else '', 'files': [{'id': fid(f), 'name': os.path.basename(f), 'size': os.path.getsize(f)} for f in files]})
    res.sort(key=lambda x: -x['when']); return res, index

STAGES = ['Plan', 'Approve plan', 'Build', 'Review', 'Approve final', 'Delivered']

def projects():
    """Every real project with where it stands in the approval workflow (read-only: this never records an approval).
    Each: {id, title, stage (index into STAGES), waiting, phrase, when, thumb, path}."""
    import gates as GT
    fid = lambda p: hashlib.sha1(os.path.abspath(p).encode()).hexdigest()[:16]
    jobs = os.path.join(_eh(), 'studio_jobs') + os.sep   # Design Studio renders are outputs, not projects
    dirs = [d for d in dict.fromkeys(GT.recent() + _dirs()) if os.path.isdir(d) and not scratch(d) and not os.path.abspath(d).startswith(jobs)]
    out, index = [], {}
    for d in dirs:
        if not (os.path.isfile(os.path.join(d, 'plan.md')) or os.path.isfile(os.path.join(d, 'story.json'))): continue
        rev = os.path.join(d, 'out', 'review', 'gates.json'); phrase = ''
        if os.path.isfile(os.path.join(d, 'final', 'MANIFEST.json')) and GT.check(d, 'final')[0]: stage = 5
        elif os.path.isfile(rev) and GT.current(d, 'final'):
            stage = 4; phrase = '' if GT.check(d, 'final')[0] else 'approve final ' + GT.code(d, 'final')
        elif os.path.isfile(os.path.join(d, 'out', 'build.json')): stage = 3
        elif GT.check(d, 'plan')[0]: stage = 2
        elif GT.code(d, 'plan'): stage = 1; phrase = 'approve plan ' + GT.code(d, 'plan')
        else: stage = 0
        imgs = sorted(glob.glob(os.path.join(d, 'out', '*.png')) + glob.glob(os.path.join(d, 'out', 'thumbs', '*.png')) + glob.glob(os.path.join(d, 'out', 'carousel', '*-01.png')))
        th = imgs[0] if imgs else ''
        if th: index[fid(th)] = th
        when = max([os.path.getmtime(os.path.join(d, f)) for f in ('plan.md', 'story.json') if os.path.isfile(os.path.join(d, f))] + ([os.path.getmtime(th)] if th else []))
        out.append({'id': fid(d), 'title': _title(d), 'stage': stage, 'stageName': STAGES[stage], 'waiting': bool(phrase), 'phrase': phrase, 'when': int(when),
                    'thumb': fid(th) if th else '', 'path': d})
    out.sort(key=lambda x: (not x['waiting'], -x['when'])); return out, index
