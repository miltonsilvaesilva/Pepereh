import sys, subprocess, glob, imageio_ffmpeg
# Uso: python3 montar-reel.py <prefixo, ex. qui10-reel> <saida.mp4> <segundos por cena>  (corre na pasta que contém out/<prefixo>-cena-N.png)
pref, out, dur = sys.argv[1], sys.argv[2], float(sys.argv[3])
files = sorted(glob.glob(f'out/{pref}-cena-*.png'), key=lambda f:int(f.split('-')[-1][:-4]))
ff = imageio_ffmpeg.get_ffmpeg_exe(); T=0.4; n=len(files)
args=[ff,'-y']
for f in files: args += ['-loop','1','-t',str(dur+T),'-i',f]
fc=''; prev='[0:v]'; off=0
for i in range(1,n):
    off += dur; lab=f'[v{i}]'
    fc += f'{prev}[{i}:v]xfade=transition=fade:duration={T}:offset={off:.2f}{lab};'
    prev=lab
fc = fc.rstrip(';')
args += ['-filter_complex',fc,'-map',prev,'-r','30','-c:v','libx264','-pix_fmt','yuv420p','-s','1080x1920','-movflags','+faststart',out]
subprocess.run(args,check=True,capture_output=True)
print(out)
