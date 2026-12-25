# Trilha original (sintetizada) do caso Patrícia (Bom Repouso): drone grave, pad em Dó menor, piano esparso, batidas nas viradas.
import numpy as np, soundfile as sf
SR=48000; DUR=133.0; N=int(SR*DUR); t=np.arange(N)/SR
out=np.zeros((N,2))
def env(a,b,fi=1.0,fo=1.5):
    e=np.clip((t-a)/fi,0,1)*np.clip((b-t)/fo,0,1); return e
def hz(n): return 440*2**((n-69)/12)
# drone
for n,v in ((36,0.18),(43,0.08),(48,0.05)):
    s=np.sin(2*np.pi*hz(n)*t+0.3*np.sin(2*np.pi*0.1*t)); out+= (v*s*env(0,DUR,4,4))[:,None]
# pad: Cm Ab Fm G, 8 s cada
acordes=[(60,63,67),(56,60,63),(53,56,60),(55,59,62)]
for k in range(int(DUR//8)+1):
    a=k*8.0; ch=acordes[k%4]
    for n in ch:
        for det in (-0.12,0.12):
            s=np.sin(2*np.pi*hz(n+det)*t)
            out[:,0 if det<0 else 1]+=0.035*s*env(a,a+9,2.5,2.5)
# piano: notas esparsas com decaimento
mot=[72,75,79,77,75,74,72,67]
def nota(a,n,v=0.16):
    i=int(a*SR); L=int(3.5*SR); tt=np.arange(L)/SR
    s=(np.sin(2*np.pi*hz(n)*tt)+0.35*np.sin(4*np.pi*hz(n)*tt)+0.1*np.sin(6*np.pi*hz(n)*tt))*np.exp(-tt*1.6)*v
    j=min(N,i+L); out[i:j,0]+=s[:j-i]*0.9; out[i:j,1]+=s[:j-i]
for a0,a1 in ((0.3,12.4),(17.63,50.53),(117.63,129.5)):
    k=0; a=a0
    while a<a1: nota(a,mot[k%8]); a+=1.15 if a0>17 else 2.1; k+=1
# pulso grave (coração) na parte tensa
for a in np.arange(51.23,89.03,0.85):
    i=int(a*SR); L=int(0.35*SR); tt=np.arange(L)/SR
    s=np.sin(2*np.pi*55*tt*(1-0.3*tt))*np.exp(-tt*12)*0.32; j=min(N,i+L); out[i:j]+=s[:j-i,None]
# boom + riser nas viradas
def boom(a,v=0.7):
    i=int(a*SR); L=int(3*SR); tt=np.arange(L)/SR
    s=np.sin(2*np.pi*(38+40*np.exp(-tt*8))*tt)*np.exp(-tt*1.4)*v + np.random.randn(L)*np.exp(-tt*9)*0.08
    j=min(N,i+L); out[i:j]+=s[:j-i,None]
def riser(a,d=1.8):
    i=int((a-d)*SR); L=int(d*SR); tt=np.arange(L)/SR
    s=np.random.randn(L)*(tt/d)**2*0.12; out[i:i+L]+=s[:,None]
for a in (17.53,34.53,51.23,80.63,109.43,117.63): riser(a); boom(a)
# corte seco quando o áudio dela para (14,4 s): silêncio até a narração
out[int(14.4*SR):int(15.6*SR)]=0
out[int(15.6*SR):int(17.6*SR)]*=np.linspace(0,1,int(17.6*SR)-int(15.6*SR))[:,None]
out[:int(14.4*SR)]*=0.55
# fecho
out*=np.clip((DUR-t)/3,0,1)[:,None]
out/=np.max(np.abs(out))*1.12
sf.write("/tmp/claude-0/s/174315081903/scratchpad/audiocaso/trilha.wav",out,SR)
