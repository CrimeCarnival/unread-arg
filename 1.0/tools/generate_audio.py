"""Generate offline story assets; credentials never enter the browser."""
import json
from pathlib import Path
import urllib.request
import ssl

ROOT = Path(__file__).resolve().parents[1]
key = next(line.split('=', 1)[1].strip().strip('\"\'') for line in (ROOT.parent / '.env.local').read_text().splitlines() if line.startswith('MINIMAX_API_KEY='))
clips = [
    ('miss-you', '……也没什么事。<#1.4#>就是想听听你声音。<#1.8#>你忙你的，<#0.8#>不用回。', 'sad', 0.8),
    ('scarf', '孩子啊，<#1.2#>妈最近在给你织围巾，灰色的，<#1.2#>你小时候说灰色好看……<#2.2#>也不知道你现在还喜不喜欢。<#1.6#>你那儿冬天冷，你上班路上戴。<#1.6#>妈手慢，可能要织一阵子。<#1.8#>你别嫌土啊。', 'calm', 0.78),
]
manifest = []
for name, text, emotion, speed in clips:
    payload = dict(model='speech-2.8-hd', text=text, stream=False,
        voice_setting=dict(voice_id='Chinese (Mandarin)_Kind-hearted_Elder', speed=speed, vol=1, pitch=-1, emotion=emotion),
        audio_setting=dict(sample_rate=32000, bitrate=128000, format='mp3', channel=1), language_boost='Chinese', output_format='hex')
    req = urllib.request.Request('https://api.minimax.cn/v1/t2a_v2', data=json.dumps(payload).encode(), headers={'Authorization': 'Bearer '+key, 'Content-Type': 'application/json'})
    with urllib.request.urlopen(req, timeout=180, context=ssl.create_default_context(cafile='/etc/ssl/cert.pem')) as response:
        result = json.load(response)
    status = result.get('base_resp', {})
    if status.get('status_code') != 0:
        raise RuntimeError(str(status))
    audio = bytes.fromhex(result['data']['audio'])
    (ROOT / 'assets/audio' / (name+'.mp3')).write_bytes(audio)
    duration = result['extra_info']['audio_length'] / 1000
    manifest.append(dict(id=name, text=text, emotion=emotion, speed=speed, duration=duration, model=payload['model'], voice=payload['voice_setting']['voice_id']))
    print(name, duration, 'seconds', len(audio), 'bytes', flush=True)
    (ROOT / 'assets/audio/manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2))
