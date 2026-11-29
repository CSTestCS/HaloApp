# Export the reference-measured helmets (refhelm.py builds) as app models.
#   blender -b --factory-startup -P refexport.py -- out_dir [id,id|all]
import sys, os, json
sys.path.insert(0, os.path.dirname(__file__))
from lib import reset, bake_ao, export_glb
import refhelm

APP_IDS = {'helm3': 'lighthouse', 'helm5': 'breaker', 'helm7': 'strider', 'helm8': 'bulb', 'helm9': 'trooper',
           'helm4': 'seal', 'helm10': 'riptide', 'sentry': 'sentrymk', 'paragon': 'paragon', 'overwatch': 'overwatch'}

if __name__ == '__main__':
    argv = sys.argv[sys.argv.index('--') + 1:]
    out_dir = argv[0]
    ids = list(APP_IDS) if len(argv) < 2 or argv[1] == 'all' else argv[1].split(',')
    os.makedirs(out_dir, exist_ok=True)
    here = os.path.dirname(os.path.abspath(__file__))
    for hid in ids:
        reset()
        prof, fn = refhelm.BUILDS[hid]
        parts = fn(json.load(open(os.path.join(here, prof))))
        bake_ao(parts)
        export_glb(parts, os.path.join(out_dir, f'helm_{APP_IDS[hid]}.glb'))
        print('BUILT', hid, APP_IDS[hid], sum(sum(len(f.vertices) - 2 for f in p.data.polygons) for p in parts))
