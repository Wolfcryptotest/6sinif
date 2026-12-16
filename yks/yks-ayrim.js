// Bir sınıf konusunun soruları birden çok YKS konusuna dağılıyorsa (araclar/yks-esleme.json), her sorunun gideceği konu burada yazar.
// YKS_AYRIM[ders][sınıf konusu] = { "*": [listede olmayan soruların konusu], "konu sırası": "soru özetleri", "3+4": iki konuya birden, "-": YKS'de sorulmaz }.
// Soru özeti, soru metninden hesaplanır (index.html: soruOzet); havuz yeniden üretilince sıra değişse de bozulmaz. Metni değişen ya da yeni soru "*" konusuna gider.
window.YKS_AYRIM = {
"tyt-tur": {
  "8:tur3k3": {"4":"cg1saz 1kzy1 zmcq80 jp76np","5":"1wgxh7k 1y9baoh","*":[3],"3+4":"acegyv"}
},
"tyt-mat": {
  "7:m1k4": {"12":"eh3ez5 dhns1j l3brqq ic7833 jtw9k2 m2qxe9 hvmgyx","*":[4]},
  "7:m2k3": {"16":"1frato0 imf40m 16zjfdi l4xan2 1trcpg6 h67y9v icomwq g55gn 1qaf2p9","*":[10]},
  "10:mat3k1": {"*":[26]}
},
"tyt-geo": {
  "9:mat3k1": {"2":"1xyf3d6 8mz3jd 18cazd4 g0l360 1blz9xw","3":"fl5883 1dj0c8x 1mz4hpx kziq9f 7vxfum ubrc23 bkdfzb oevjxp 17upt7k 1h6oxiy","7":"15918gq 1jhbk73 1t9twy3 1eth3sk cp9ygn 1yib5zt 1122voa 1i2l99l 1nc2spl lu1zfv ggbng8 xadzce sobcza","*":[1]}
},
"tyt-tar": {
  "9:tar3k1": {"4":"1tpw73h a5hyv0 i3wwct eeqxxv dtqlav 1rmtr7c f6wb4y 1nzucm5","5":"1r1rbjd 1tebced 1ars7ar 1ot1hwx wbleex 1enk492 14ljmmc qhlp5i","*":[3]},
  "10:tar2k1": {"8":"2e4fg4 1xpe3wv 5aby42","*":[7]},
  "11:tar4k1": {"17":"1w88ceg 1iofbxk iedte2 wmy1lr 7eynu0 gywps6 197p0xk 1u6fts3 1g8crgi","18":"9u37zn 3l42ph p54nsr v0ndko eluc91 1v3kwi 16z990t chyudq 5j9vfn","*":[16],"16+17+18":"zduptz"}
},
"tyt-cog": {
  "9:cog1k1": {"0":"mezrgg 19wyxpo 14jv3sj jb4ery 1cnh60v","*":[3]},
  "9:cog2k1": {"1":"3swutf","4":"1pru8sf 1l9le8b 1udiyuk to0yu7 f44jwn","6":"1930e1h","7":"1v15jwi","*":[2]},
  "9:cog3k1": {"10":"oa6hyk 1fm6cp4 26zukr","*":[8],"8+10":"1fb2jhu"},
  "10:cog2k1": {"*":[8],"8+10":"18zf34q iiefxt"},
  "9:cog4k1": {"13":"egdplx 1ti6jhj 177waoz e3doya 1gw9q5p 6occo5 18rnl12","*":[12]},
  "10:cog3k1": {"13":"egdplx s85ufa xa5dpe vanv6o 1ggalp8 58sivn 1gtb0vq 1mjihtv 18isacu 64bj53","*":[12]},
  "10:cog4k1": {"14":"hsb78u rkswxe o46929 1n0yr62 r8gwh3 1rp6kkx","16":"m1p3rp","*":[17]}
},
"tyt-fel": {
  "10:fel4k1": {"3":"om6t2d 1y6tbts 1fc9arx 1f5yf9g huxpal ahc1iw 5x6jhu","*":[6]}
},
"tyt-din": {
  "9:din1k1": {"*":[0],"0+7":"mvjuqr 1j3ky1 15our3n y3cutp"},
  "9:din2k1": {"6":"ynwu3d 1thg541 s9mcn3 f5ij1n 1b25v0s a91y24 145yfwc","*":[1]},
  "9:din3k1": {"2":"1d4iisa 1amjzc1","*":[4],"2+4":"avl527 1q2rsa"}
},
"tyt-fiz": {
  "9:fiz2k1": {"3":"4pnk5l 1x8ntf1 axhw45 102g5nw j16ey2 jvk8es","*":[2]},
  "11:fiz3k2": {"8":"b9w6u5 165c4as 14kf3d","*":[6],"-":"zeg5h3 f2h7pe r5dd0q 1r52i07 4eb3gb 1eat09q 3b9p51 1s6ydkf 1gsrff"}
},
"tyt-kim": {
  "10:kim3k1": {"*":[4],"4+10":"1a1lf1q"},
  "10:kim1k1": {"5":"1xb14rh sf0yy2","7":"5i5xk5 1p9wytd itywvd 1eqdkp7 ypp2ve gwjtcm olbz3x cy9zup","*":[6]}
},
"tyt-bio": {
  "9:bio2k1": {"3":"1rju4do 1h28fjr ecnjoq m5kc4p 1y1db8e","*":[2]},
  "6:f3k1": {"6":"1a0ojsw 18vnupy 1c5oyo9 thddrp d6wk9d 14uiv1x 4wnw86 1r70d8u","*":[5]}
},
"ayt-geo": {
  "11:mat4k1": {"3":"mk5t0k tfor3v 17qjnqy 164u01k 5ul8tl 1gydbwq 1fnohnw dl3in2 5ei1rj","*":[2]}
},
"ayt-fiz": {
  "11:fiz1k1": {"0":"y32hpr l3ku2w jbvxw6 1j8ws0e yp578w 1t58l3k 10wx2jb j2ndfx n8mjgc 17nmwt9","1":"14dchbf 1xow5ha omc2h8 11kosjk 1lfnzkj 8jqalu 1n37sdm 1b07s2l","*":[3]},
  "11:fiz1k2": {"3":"zdvdoy 1inz38e 1xh111o 3zs8ga p4eigj 2zy059 yxh3oy 18argn1 z2jeqk 1l555k4 am6q04 1uxrtd4 fzzd78 1uu7qxd 1ggcuzn nbvzqo nawdp1 1dvxdd3 cgjjqi","*":[2]},
  "11:fiz2k2": {"5":"1iimnqg 1737xo4 c4ugqa n337bz 1edm6is 5byqbv 19ugwpp 166x1hf 15q7z3c 14n2msz y5xjuh ujmrli 4wfv2k 11kem0q 1c1mcqj","*":[6]},
  "11:fiz3k1": {"8":"gwgp95 rnp38g 1ek6bny","*":[7]},
  "11:fiz3k2": {"10":"5qegfh magz37 102ijnd lrz4cd sr7gzd 14n5kjv 1cb9un ci4p5c 1axlzb7 1ajkk69 189xulq gis0am","11":"1eat09q","13":"f2h7pe 1gsrff","*":[12]},
  "11:fiz3k3": {"13":"1eaxmhm 1s21ff1 iof07u gr1klz bdhhu1 1ttd7vz 11ft0ad 1ayd0tb 17zkpa1 eewz3e vy9pik vigw75 1qmrdm","*":[12],"-":"wshlqc"}
},
"ayt-kim": {
  "11:kim4k1": {"4":"176bjbk 1y5nonp 17uygd7 h0pcad 10yfu1p 1pir1bv 1f066hs 1evwk0y ku5zo3 1ckoo3u","*":[3]}
},
"ayt-bio": {
  "11:bio1k1": {"1":"h88zov p0daeg xmh22w 1gv13dr 1o0ra4x ixkw4w","*":[0]},
  "11:bio2k1": {"4":"zugdmf 1a7h59r v8cu7u 1rqal6b 1bj0s67 tjbda2 14jo1m5 1ohxf39 1i92ygs","*":[3]},
  "11:bio3k1": {"6":"1kyo1s0 1jzttia 12m1jsm 1uad160","7":"1845r7 ny8w9h edpl54 lcsmga","*":[5]}
},
"ayt-edb": {
  "10:edb2k1": {"*":[9],"1+9":"110eqzz dgf72l 15z1j6m 2vedxl 14gzint"},
  "10:edb1k1": {"1":"1tet48t","6":"9jhepf hq2xst 134530f 1q53hgi","*":[8]},
  "10:edb3k1": {"6":"12b14ba 3vv95z 1xavngt gj4y4q 10v04jk 1fgxn8q 1229x6f p60ivb","8":"c4bm26 pdk8s2 1c91ne9 r2ty41 oi9abk 1mh25s3","*":[7]},
  "12:edb1k1": {"*":[13]}
},
"ayt-tar": {
  "12:ink4k1": {"3":"f8zaes i6whnn xzta7a","4":"ivzh5m 1th45tv tqdnt6 10m5ozx iq3xwd","*":[2]}
},
"ayt-cog": {
  "11:cog3k1": {"5":"d0m2g cqq8zt 11d7hfn 1vh5ulm 18hsm68","6":"1kz8vj1","*":[4]}
},
"ayt-fel": {
  "11:fel4k1": {"4":"1ju7t2q 1my7iap j3fcve","*":[3]},
  "12:lp1c": {"6":"1br1ytb khmegb","*":[8],"6+8":"m1femp 4p4nhn sci82u"},
  "12:ls1a": {"10":"crj5a 1apqdpa","*":[9]},
  "12:ls1b": {"14":"4uoclk 2l0a78","*":[11]},
  "12:ls1c": {"12":"n0elj4 1467hkn","*":[13],"12+13":"1h6o2kp 7zrjfb"},
  "12:lm1a": {"16":"17yxp0p 3xaq7p 16iy1eh 1rhky41 12mvlng","*":[15]}
},
"ayt-din": {
  "12:din4k1": {"9":"1ijw7tt 6mxp9k 1d8h47u 1bkpv4l 9kv2l1 13vmwr3 503zv1 rnt2h7 11wafu 16dkeom 1itr5f9 1fuy3vt 1f3bdqj oiugm2 13vng0v dbkstx","*":[8]}
}
};
