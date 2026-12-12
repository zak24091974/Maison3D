#!/usr/bin/env bash
# Maison 3D: turns a NeonPlan 3D tree into Maison 3D (run at the repository root on a fresh upstream checkout).
# Renames the integration (domain maison3d, card custom:maison3d-card, panel /maison3d, elements m3d-*), keeps the
# links to NeonPlan's site, shop and GitHub, takes over a NeonPlan plan once, keeps NeonPlan's installation fingerprint.
set -euo pipefail
[ -d custom_components/neonplan3d ] || { echo "no custom_components/neonplan3d here"; exit 1; }
git mv custom_components/neonplan3d custom_components/maison3d
for f in $(git ls-files | grep neonplan3d || true); do n=${f//neonplan3d/maison3d}; mkdir -p "$(dirname "$n")"; git mv "$f" "$n"; done
FILES=$(git ls-files | grep -vE '\.(png|jpg|jpeg|gif|webp|ico|woff2?|glb|bin|zip|mp3|wav|onnx|mp4)$' | grep -vE '^custom_components/maison3d/frontend/.*\.js$')
perl -pi -e '
  s#([Mm]astershort)/neonplan3d#$1/__UP__#g;
  s#mastershort\.de/(en/)?neonplan3d#mastershort.de/$1__UP__#g;
  s/neonplan3d/maison3d/g; s/NEONPLAN3D/MAISON3D/g; s/Neonplan3d/Maison3d/g; s/fp3d-/m3d-/g;
  s/__UP__/neonplan3d/g' $FILES 2>/dev/null
C=custom_components/maison3d
perl -pi -e 's/^LEGACY_DOMAIN = .*/LEGACY_DOMAIN = "neonplan3d"  # Maison 3D: copies the plan of an installed NeonPlan 3D once (never moves it)/; s/PANEL_TITLE = "NeonPlan 3D"/PANEL_TITLE = "Maison 3D"/; s/mdi:floor-plan/mdi:home-variant/' $C/const.py
perl -pi -e 's/floorplan_3d/neonplan3d/g' tests/test_init.py $C/storage.py
perl -pi -e 's/"floorplan-3d.unsaved"/"neonplan3d.unsaved"/' frontend/src/building-controller.ts
perl -pi -e 's/sha256\(f"maison3d:\{instance_id\}"/sha256(f"neonplan3d:{instance_id}"/' $C/packs.py
perl -pi -e 's/"name": "NeonPlan 3D"/"name": "Maison 3D"/' $C/manifest.json hacs.json
perl -pi -e 's/"title": "NeonPlan 3D"/"title": "Maison 3D"/; s/NeonPlan 3D est déjà/Maison 3D est déjà/' $C/strings.json $C/translations/*.json
perl -pi -e 's#<h1>NeonPlan 3D</h1>#<h1>Maison 3D</h1>#' frontend/src/panel.ts
perl -pi -e 's/card_name: "NeonPlan 3D"/card_name: "Maison 3D"/' frontend/src/i18n.ts
perl -pi -e 's/"card_name": "NeonPlan 3D"/"card_name": "Maison 3D"/' frontend/lang/*.json
perl -pi -e 's/("maison3d-3d\.js": )\d+ \* 1024/${1}1100 * 1024/; s/("maison3d\.js": )\d+ \* 1024/${1}950 * 1024/' frontend/build.mjs
python3 - <<'PY'
import json
d=json.load(open('hacs.json')); d['zip_release']=False; d.pop('filename',None)
open('hacs.json','w').write(json.dumps(d,indent=2)+'\n')
PY
echo "renamed"
