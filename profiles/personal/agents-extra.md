
## This laptop overheats easily

The CPU often hits 90% and the session can die. For heavy commands (ffmpeg,
builds, training, embedding ingest):

- Wrap them with `nice -n 19`.
- Limit threads explicitly (`-threads 1`, `OMP_NUM_THREADS=1`).
- Run long encodes in the background, do not wait on them in the foreground.
- For Next.js 16 dev, use `next dev --webpack`. Turbopack crashes this laptop.
