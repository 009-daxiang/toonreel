#!/usr/bin/env python3
"""定向转写：御狐2/御狐3/逆江湖2 各 EP1-20（FB 文案素材）"""
import json, os, time
from faster_whisper import WhisperModel

DRIVE = '/Volumes/NEWSMY 1'
OUT = '/Users/daxiang/.zcode/workspace/default/toonreel/tools/tiktok/transcripts'
MAXEP = 20
DRAMAS = ['御狐2赤霄少年', '御狐3玄凤榜首', '逆江湖之苍生为局第二季']

MODEL = WhisperModel("small", device="cpu", compute_type="int8")

jobs = []
for folder in DRAMAS:
    for ep in range(1, MAXEP + 1):
        out_json = os.path.join(OUT, folder, f'ep{ep:04d}.json')
        if os.path.exists(out_json):
            continue
        src = os.path.join(DRIVE, folder, f'{folder}-第{ep}集.mp4')
        if os.path.exists(src):
            jobs.append((folder, ep, src, out_json))
        else:
            print(f'MISSING: {src}', flush=True)

print(f'待转写: {len(jobs)} 集', flush=True)
t0 = time.time()
fails = 0
for i, (folder, ep, src, out_json) in enumerate(jobs, 1):
    try:
        segs_iter, info = MODEL.transcribe(src, language='zh', beam_size=5,
                                           vad_filter=True, vad_parameters={'min_silence_duration_ms': 400})
        segs = [{'start': round(x.start, 2), 'end': round(x.end, 2), 'text': x.text.strip()}
                for x in segs_iter]
        os.makedirs(os.path.dirname(out_json), exist_ok=True)
        json.dump({'file': os.path.basename(src), 'ep': ep, 'duration': round(info.duration, 1),
                   'segments': segs}, open(out_json, 'w'), ensure_ascii=False)
        if i % 5 == 0 or i == len(jobs):
            print(f'[{i}/{len(jobs)}] {folder} ep{ep}: {len(segs)} segs | {time.time()-t0:.0f}s', flush=True)
    except Exception as e:
        fails += 1
        print(f'[{i}/{len(jobs)}] FAIL {folder} ep{ep}: {str(e)[:70]}', flush=True)
print(f'ALL DONE: {len(jobs)} 集, 失败 {fails}, 总耗时 {(time.time()-t0)/60:.1f}min', flush=True)
