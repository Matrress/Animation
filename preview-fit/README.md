# Whole pictures in the small window of the first screen, 30 Dec 2026

The owner: the Ambient mattress under the first screen looked eaten and badly placed, and its ground should agree with the photograph above; check the
other models for the same.

Cause: the window is 2.125:1 and fills itself with the picture, so a picture of another shape loses its top, bottom or sides.

Checked live: every tab of every television with that window (Bio Comfort and Bio Comfort Dual Plush have none). Changed, on that window only:

| Product | Tab | Was seen | Now |
|---|---|---|---|
| Ambient 644710849 | Comfort | 64 % | composed scene on the ground of the photograph above |
| Orthopaedic 644846882 | Support | 67 % | the two faces at three heights, whole (captions under the drawings left out) |
| Partners 830495507 | Shared Topper | 74 % | the rolled topper, whole |
| Partners Topper 830537767 | Comfort | 94 % | the drawing with a margin |

Left as they are: film posters and films (scenery, nothing lost), the baby mattress's close view of the latex core (a close view on purpose),
pictures whose cut part is only empty ground. Galleries, topics and the Classic View keep their own pictures.

How: `tools/fit.py` composes the pictures; `tools/patch.py` changes one picture name in the **live** television file of each model; the description then
changes only its television file name. `release.json` holds old and new names; `rollback/` the descriptions before. Server backups:
`product-644710849-302f32fd0b455621cc125954.json`, `product-644846882-b0c2f2b7e62349a1d94ee433.json`,
`product-830495507-1886f5761651401f385de02d.json`, `product-830537767-64902146ed032b732b835478.json`.

**A later full build of one of these four televisions brings the old picture back** unless its first-screen picture is taken from `media/`, or
`patch.py` is run on the new file.
