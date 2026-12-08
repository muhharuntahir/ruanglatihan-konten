import re, subprocess, sys, json
def silences(path, noise="-38dB", d=0.18):
    out = subprocess.run(["ffmpeg","-nostats","-i",path,"-af",f"silencedetect=noise={noise}:d={d}","-f","null","-"],capture_output=True,text=True).stderr
    st=[float(x) for x in re.findall(r"silence_start: ([\d.]+)",out)]
    en=[(float(a),float(b)) for a,b in re.findall(r"silence_end: ([\d.]+) \| silence_duration: ([\d.]+)",out)]
    dur=float(subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",path],capture_output=True,text=True).stdout)
    res=[]
    for i,s in enumerate(st):
        e = en[i][0] if i<len(en) else dur
        res.append((s,e))
    return res,dur
if __name__=="__main__":
    s,d=silences(sys.argv[1]); print(d); print(" ".join(f"{a:.2f}-{b:.2f}" for a,b in s))
