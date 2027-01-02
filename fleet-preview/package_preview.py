"""Build a standalone offline WebGL preview from generated GLB files and live Switchyard route/camera code."""
from pathlib import Path
import base64,json,re,gzip
root=Path(__file__).resolve().parent
repo=root.parent if (root.parent/'src'/'simulation.mjs').exists() else root.parent/'switchyard'
(root/'models').mkdir(exist_ok=True)
for p in (root/'models-compressed').glob('*.glb.gz'):
    (root/'models'/p.stem).write_bytes(gzip.decompress(p.read_bytes()))
models={p.stem:base64.b64encode(p.read_bytes()).decode('ascii') for p in sorted((root/'models').glob('*.glb'))}
sim=(repo/'src/simulation.mjs').read_text().replace('export ','')
cam=re.sub(r'^import[^\n]*\n','',(repo/'src/camera.mjs').read_text(),flags=re.M).replace('export ','')
mechanics=(root/'coupling.mjs').read_text().replace('export ','')
template=(root/'preview_template.html').read_text()
output=template.replace('__GLB_DATA__',json.dumps(models,separators=(',',':'))).replace('__SIMULATION__',sim).replace('__CAMERA__',cam).replace('__COUPLING__',mechanics)
(root/'Switchyard_3D_Fleet_Preview.html').write_text(output)
print('Preview size',len(output), 'bytes; models', len(models))
