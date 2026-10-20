#!/usr/bin/env bash
# Downloads original site assets into public/images.
# Gallery: tries the full-size upload first, falls back to the Elementor thumb.
set -u
BASE="https://asiamubudretreat.com/wp-content/uploads"
OUT="public/images"
mkdir -p "$OUT/gallery"
UA="Mozilla/5.0"

get() { curl -sfL -A "$UA" "$1" -o "$2" && [ -s "$2" ]; }

get "$BASE/2024/03/logo-as-i-am.png" "$OUT/logo.png"
get "$BASE/2024/03/cropped-ico-asiam--300x300.png" "$OUT/icon.png"
get "$BASE/2024/03/banner.png" "$OUT/banner.png"
get "$BASE/2024/03/DSC02610-Large.jpeg" "$OUT/centre.jpeg"
get "$BASE/2021/08/lotus-spa-template-homepage-services-section-img-bg.jpg" "$OUT/services-bg.jpg"

THUMBS=(
DSC02596-Large-qloq9hru9pgwikvzen7wfzsi5juul5k3xg4nq1dycw
DSC02614-Large-qloq9eybp7d1jr02v400qii4de8qy28wx267a7i4vk
DSC02649-Large-qloq9e0hidbr851g0lle60qns0ddqd56kxipsxjj1s
DSC02723-Large-qloq9c4t4p96kx46bks5117ql8mnayxpwo7qudmbe8
DSC02771-Large-qloq9b6yxv7w9b5jh2digjg9zura39tzkjk9d3npkg
DJI_0027-Large-qlp59g687kmlukkmg1korqkutuhg9t57hz9w88sg1c
DSC03213-Large-qloqdmac9j47gyw9bfeydybc0fiudbxp5v7djr9r1s
DSC03059-Large-qlp5e94j537d6tlee4c1iixo4qszm47thrb8j5o08g
DSC03199-Large-qlp5qlq6xq3zqdnl9yikrwqp3zxlqy8uuvvwj1cshc
DSC03186-Large-qlp5hc1hjjf78t4aega0oqy287maueg590aj5t3ju8
UBS05554-Large-qlp80yd5p6ucwi1aejzw84mipa1a4b69ihhc5r93cg
UBS05541-Large-qlp80whhbirs9a40pj6n353liiajowysu86d77bvow
DSC02869-Large-qlp80tnyr0nxag845zyrdnt7qcog1tnltu7wrdg27k
UBS05574-Large-qlp80rsadclcn8augz5i8oaajkxpmfg55kwxstiuk0
UBS05531-Large-qlp80vjn4oqhxo5dv0s0inc4x4f6h7v2i3ivpxd9v4
)
for t in "${THUMBS[@]}"; do
  name="${t%%-Large-*}"
  dest="$OUT/gallery/$name.jpeg"
  for ym in 2024/03 2024/04 2024/02; do
    get "$BASE/$ym/$name-Large.jpeg" "$dest" && { echo "full  $name ($ym)"; continue 2; }
  done
  get "$BASE/elementor/thumbs/$t.jpeg" "$dest" && echo "thumb $name" || echo "FAIL  $name"
done
