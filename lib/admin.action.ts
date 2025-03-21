"use server";

import { base } from "./airtable";

// const placementLetters = [
//   {
//     matricNo: "23CI033256",
//     url: "https://dl.dropboxusercontent.com/scl/fi/dykq6en1zgs61jycx89f7/Placement-letters-50.pdf?rlkey=8nsoat6kxchdwxo5xnl57gm7l&dl=0",
//     fileName: "Placement letters-50.pdf",
//   },
//   {
//     matricNo: "23CP033914",
//     url: "https://dl.dropboxusercontent.com/scl/fi/bdwlhjgi6m5fqoc73f7kc/Placement-letters-32.pdf?rlkey=6armhqvmfl1alv9tehxldlh1q&dl=0",
//     fileName: "Placement letters-32.pdf",
//   },
//   {
//     matricNo: "22CK031370",
//     url: "https://dl.dropboxusercontent.com/scl/fi/owzt94dnx3f9ckztdyrpr/Placement-letters-57.pdf?rlkey=kvo3j7nl3z2lrc7v7expm99gn&dl=0",
//     fileName: "Placement letters-57.pdf",
//   },
//   {
//     matricNo: "23PBF02625",
//     url: "https://dl.dropboxusercontent.com/scl/fi/128e316fdxt4pwt1andh5/Placement-letters-64.pdf?rlkey=wbvj1ov50s9c5nq8mq9d3hg77&dl=0",
//     fileName: "Placement letters-64.pdf",
//   },
//   {
//     matricNo: "22CJ031150",
//     url: "https://dl.dropboxusercontent.com/scl/fi/vvun09vncmknfpu86eztm/Placement-letters-74.pdf?rlkey=5u3u9yea1b1hlisfokgan7xyq&dl=0",
//     fileName: "Placement letters-74.pdf",
//   },
//   {
//     matricNo: "23CJ033379",
//     url: "https://dl.dropboxusercontent.com/scl/fi/hvis17cokv2tkf869bmoi/Placement-letters-76.pdf?rlkey=pw2yiu8a0z8birdhhqfdksvf2&dl=0",
//     fileName: "Placement letters-76.pdf",
//   },
//   {
//     matricNo: "22CK031283",
//     url: "https://dl.dropboxusercontent.com/scl/fi/xd85log3uedt17to2ccsb/Placement-letters-100.pdf?rlkey=6m1jzv405kscymx7u9huvnvvs&dl=0",
//     fileName: "Placement letters-100.pdf",
//   },
//   {
//     matricNo: "22CK031375",
//     url: "https://dl.dropboxusercontent.com/scl/fi/c11cz9g8y29f6tqfzienu/Placement-letters-130.pdf?rlkey=01m4ejk61hrlj5ycqi2ng2wey&dl=0",
//     fileName: "Placement letters-130.pdf",
//   },
//   {
//     matricNo: "23CN033815",
//     url: "https://dl.dropboxusercontent.com/scl/fi/igepsbm0d98s7js90n64n/Placement-letters-107.pdf?rlkey=i377bbw5lr3zmj9wet70uf429&dl=0",
//     fileName: "Placement letters-107.pdf",
//   },
//   {
//     matricNo: "23CE034391",
//     url: "https://dl.dropboxusercontent.com/scl/fi/du0mp6nij1ymb9h424xok/Placement-letters-108.pdf?rlkey=cgp8v5n8pj1xyirbd5kit9gst&dl=0",
//     fileName: "Placement letters-108.pdf",
//   },
//   {
//     matricNo: "22CF030877",
//     url: "https://dl.dropboxusercontent.com/scl/fi/2puf14mawravu0zzkive8/Placement-letters-114.pdf?rlkey=qc2bs6gwm2ukh97xzuupbdklq&dl=0",
//     fileName: "Placement letters-114.pdf",
//   },
//   {
//     matricNo: "23AK032409",
//     url: "https://dl.dropboxusercontent.com/scl/fi/jpabk4b1b6m6keucmnuaa/Placement-letters-120.pdf?rlkey=n5ax190es1an2w2gqssd9h160&dl=0",
//     fileName: "Placement letters-120.pdf",
//   },
//   {
//     matricNo: "240000397",
//     url: "https://dl.dropboxusercontent.com/scl/fi/ozauuzp78x9tjt8yaimz9/Placement-letters-24.pdf?rlkey=9znznu4dhiox1c1a5gpdgxw3c&dl=0",
//     fileName: "Placement letters-24.pdf",
//   },
//   {
//     matricNo: "22AA030363",
//     url: "https://dl.dropboxusercontent.com/scl/fi/7cmqtsc75i758ucvxch96/Placement-letters-41.pdf?rlkey=rn9bd705npic78xb49q9fj5y3&dl=0",
//     fileName: "Placement letters-41.pdf",
//   },
//   {
//     matricNo: "23AH032293",
//     url: "https://dl.dropboxusercontent.com/scl/fi/e3tfdo1yk7l1mtaly7thr/Placement-letters-43.pdf?rlkey=ewi3g4unbvtxlvumm7zh5c209&dl=0",
//     fileName: "Placement letters-43.pdf",
//   },
//   {
//     matricNo: "23CP033903",
//     url: "https://dl.dropboxusercontent.com/scl/fi/md5w3gt2ktb6jsu373zuj/Placement-letters-47.pdf?rlkey=9h2ztijlnqbl3ybfsoddh90tp&dl=0",
//     fileName: "Placement letters-47.pdf",
//   },
//   {
//     matricNo: "23CN033810",
//     url: "https://dl.dropboxusercontent.com/scl/fi/2evn44d66svwen0pwdmjp/Placement-letters-60.pdf?rlkey=aibtsib66xlwqu2wb5f1z0syq&dl=0",
//     fileName: "Placement letters-60.pdf",
//   },
//   {
//     matricNo: "23PCQ02659",
//     url: "https://dl.dropboxusercontent.com/scl/fi/y3jmbmcfrf4um6qmfbsh3/Placement-letters-61.pdf?rlkey=odrqlif05ady9jegwn4wzrvxo&dl=0",
//     fileName: "Placement letters-61.pdf",
//   },
//   {
//     matricNo: "240000566",
//     url: "https://dl.dropboxusercontent.com/scl/fi/h1r1i3rsqw1iy5cmew63f/Placement-letters-62.pdf?rlkey=4beajmhc5fkgfnajg4h41dw3i&dl=0",
//     fileName: "Placement letters-62.pdf",
//   },
//   {
//     matricNo: "17AA021736",
//     url: "https://dl.dropboxusercontent.com/scl/fi/jk1u44fqf3pg8njn781w3/Placement-letters-65.pdf?rlkey=z5rumncpgfdm90x2bkxpfpcy8&dl=0",
//     fileName: "Placement letters-65.pdf",
//   },
//   {
//     matricNo: "21BE028709",
//     url: "https://dl.dropboxusercontent.com/scl/fi/ypbx2q6sojgztge3mj4a1/Placement-letters-82.pdf?rlkey=djofnh1efjqxt6au01i6c6ztl&dl=0",
//     fileName: "Placement letters-82.pdf",
//   },
//   {
//     matricNo: "23PCP02598",
//     url: "https://dl.dropboxusercontent.com/scl/fi/50i0sddgq4qyp3zbu9jmi/Placement-letters-116.pdf?rlkey=3mvwc1kc05uglmqn02c4g0bk6&dl=0",
//     fileName: "Placement letters-116.pdf",
//   },
//   {
//     matricNo: "22CJ031139",
//     url: "https://dl.dropboxusercontent.com/scl/fi/h70s8t0qorqmcjf3g3854/Placement-letters-117.pdf?rlkey=0wd1ratybyzcey1965m8lvknm&dl=0",
//     fileName: "Placement letters-117.pdf",
//   },
//   {
//     matricNo: "22CB031771",
//     url: "https://dl.dropboxusercontent.com/scl/fi/vah697q2uyn5hztq75utu/Placement-letters-14.pdf?rlkey=9g9c1emr78849cg5ln594al68&dl=0",
//     fileName: "Placement letters-14.pdf",
//   },
//   {
//     matricNo: "22cg031832",
//     url: "https://dl.dropboxusercontent.com/scl/fi/yizx8560jm5p70wevfhcv/Placement-letters-93.pdf?rlkey=xobn1ran0xr35hrqjdhg9czbc&dl=0",
//     fileName: "Placement letters-93.pdf",
//   },
//   {
//     matricNo: "23BE033053",
//     url: "https://dl.dropboxusercontent.com/scl/fi/z7lpzkrf6ku1rsjqm219f/Placement-letters-94.pdf?rlkey=8oy83er8unm3pj7p6bk5aqhms&dl=0",
//     fileName: "Placement letters-94.pdf",
//   },
//   {
//     matricNo: "23PCQ02655",
//     url: "https://dl.dropboxusercontent.com/scl/fi/41v4b986es476k9tc5q8g/Placement-letters-27.pdf?rlkey=sln37iacft847yxemknrwb1m6&dl=0",
//     fileName: "Placement letters-27.pdf",
//   },
//   {
//     matricNo: "22CK031277",
//     url: "https://dl.dropboxusercontent.com/scl/fi/l4ldn5qnzbtg9rl04fl0g/Placement-letters-34.pdf?rlkey=vwmvh22ecvxkuauy1ocg49zah&dl=0",
//     fileName: "Placement letters-34.pdf",
//   },
//   {
//     matricNo: "23CA033822",
//     url: "https://dl.dropboxusercontent.com/scl/fi/7b3j4bcl434z6lp5bj86d/Placement-letters-36.pdf?rlkey=5378qpbm3cvov4swrqcxckqne&dl=0",
//     fileName: "Placement letters-36.pdf",
//   },
//   {
//     matricNo: "22AA030400",
//     url: "https://dl.dropboxusercontent.com/scl/fi/6tddt1dl6aozv5o3x3bj0/Placement-letters-40.pdf?rlkey=sk0q3lwa1ux6owoh8juy2vq7g&dl=0",
//     fileName: "Placement letters-40.pdf",
//   },
//   {
//     matricNo: "21CP029675",
//     url: "https://dl.dropboxusercontent.com/scl/fi/3tj1awdw8enrfmqsixalo/Placement-letters-48.pdf?rlkey=nd1wcsqditti8hrqqpnbhpr16&dl=0",
//     fileName: "Placement letters-48.pdf",
//   },
//   {
//     matricNo: "22AG030524",
//     url: "https://dl.dropboxusercontent.com/scl/fi/ufou2h41z6g0jnxpqo2h5/Placement-letters-89.pdf?rlkey=y3d1q63hbd004boa2r6a9h67b&dl=0",
//     fileName: "Placement letters-89.pdf",
//   },
//   {
//     matricNo: "23PCQ02663",
//     url: "https://dl.dropboxusercontent.com/scl/fi/930bnur0v46ikx04glprf/Placement-letters-102.pdf?rlkey=6lqxoqz7hi38sc0uii19hqyjx&dl=0",
//     fileName: "Placement letters-102.pdf",
//   },
//   {
//     matricNo: "23CK033583",
//     url: "https://dl.dropboxusercontent.com/scl/fi/ulkxelgx4gtpt2xk7811u/Placement-letters-105.pdf?rlkey=ajhbiikoae34wuiqufqzfyfas&dl=0",
//     fileName: "Placement letters-105.pdf",
//   },
//   {
//     matricNo: "23AF032922",
//     url: "https://dl.dropboxusercontent.com/scl/fi/1ubawbyhbk31wrvlfs9t5/Placement-letters-109.pdf?rlkey=jolp2f6kbt6je78ihdksdzqao&dl=0",
//     fileName: "Placement letters-109.pdf",
//   },
//   {
//     matricNo: "23AH032388",
//     url: "https://dl.dropboxusercontent.com/scl/fi/7xna2lu94wp66l3yutz37/Placement-letters-110.pdf?rlkey=45po0ozhe838ntv2fpo6phxs5&dl=0",
//     fileName: "Placement letters-110.pdf",
//   },
//   {
//     matricNo: "22BB030319",
//     url: "https://dl.dropboxusercontent.com/scl/fi/uc54u26q0wo41ba1ks5bk/Placement-letters-112.pdf?rlkey=5oyn9n3ucd4r070zw2wvwhf5j&dl=0",
//     fileName: "Placement letters-112.pdf",
//   },
//   {
//     matricNo: "22AH030234",
//     url: "https://dl.dropboxusercontent.com/scl/fi/dd6xdep87re97ddq534ud/Placement-letters-1.pdf?rlkey=fe5ddxuvuy5s5messu5l6mfi9&dl=0",
//     fileName: "Placement letters-1.pdf",
//   },
//   {
//     matricNo: "22AH030210",
//     url: "https://dl.dropboxusercontent.com/scl/fi/eagukcsbj9xrqjdy3iidp/Placement-letters-12.pdf?rlkey=6hilwviyl2r6tp2xl3qn3g1wm&dl=0",
//     fileName: "Placement letters-12.pdf",
//   },
//   {
//     matricNo: "22AB030588",
//     url: "https://dl.dropboxusercontent.com/scl/fi/ao8qruui5btj1mhh7f144/Placement-letters-37.pdf?rlkey=peiw667vyt4iq9ye0vh9ll69q&dl=0",
//     fileName: "Placement letters-37.pdf",
//   },
//   {
//     matricNo: "22CJ031159",
//     url: "https://dl.dropboxusercontent.com/scl/fi/3axe5sehjhbhb62yncyu9/Placement-letters-39.pdf?rlkey=usyexlmaq6sdqkzyp5u50bvzl&dl=0",
//     fileName: "Placement letters-39.pdf",
//   },
//   {
//     matricNo: "23CF033117",
//     url: "https://dl.dropboxusercontent.com/scl/fi/l1m5it8jef5nv70ggi15v/Placement-letters-44.pdf?rlkey=nb9pd5raobami3nw38xb3139f&dl=0",
//     fileName: "Placement letters-44.pdf",
//   },
//   {
//     matricNo: "23CG034030",
//     url: "https://dl.dropboxusercontent.com/scl/fi/dbhie1d7u3j50l9frl4u2/Placement-letters-56.pdf?rlkey=8iqj23wc98lpjlm3vjx0fjbm9&dl=0",
//     fileName: "Placement letters-56.pdf",
//   },
//   {
//     matricNo: "23PAE02529",
//     url: "https://dl.dropboxusercontent.com/scl/fi/95de000wvtedcywsmzo53/Placement-letters-63.pdf?rlkey=i5agps1nn7rvzy9ry38rduwbm&dl=0",
//     fileName: "Placement letters-63.pdf",
//   },
//   {
//     matricNo: "23AH032289",
//     url: "https://dl.dropboxusercontent.com/scl/fi/9nm16a62bb0dnfgiwevdq/Placement-letters-66.pdf?rlkey=nxfdpww2rc64h0ay1rlp1r8e8&dl=0",
//     fileName: "Placement letters-66.pdf",
//   },
//   {
//     matricNo: "22AA030463",
//     url: "https://dl.dropboxusercontent.com/scl/fi/7tsip7phv7vofro7ab6lp/Placement-letters-71.pdf?rlkey=4qiv1bt4d7g32gnxu0q3mcsum&dl=0",
//     fileName: "Placement letters-71.pdf",
//   },
//   {
//     matricNo: "17AK022240",
//     url: "https://dl.dropboxusercontent.com/scl/fi/zrgptbrrenl6zizpdsgkf/Placement-letters-83.pdf?rlkey=8j0wk8sw9zl0cj8xj3rchuyx9&dl=0",
//     fileName: "Placement letters-83.pdf",
//   },
//   {
//     matricNo: "23AF032926",
//     url: "https://dl.dropboxusercontent.com/scl/fi/qxgy9hcfw7nfjl74v0hju/Placement-letters-85.pdf?rlkey=t5c2ri0ik4d0ggh4r3vrmqltu&dl=0",
//     fileName: "Placement letters-85.pdf",
//   },
//   {
//     matricNo: "22CM031414",
//     url: "https://dl.dropboxusercontent.com/scl/fi/k70ew2y6m1mhjs6lwxg93/Placement-letters-96.pdf?rlkey=nji0g8x84yit2msnr2gwqo9hq&dl=0",
//     fileName: "Placement letters-96.pdf",
//   },
//   {
//     matricNo: "22CM031420",
//     url: "https://dl.dropboxusercontent.com/scl/fi/sq1qqaoohdbcgilr5s6r0/Placement-letters-99.pdf?rlkey=9fbpw98l8e2vhja8abfdwvpbu&dl=0",
//     fileName: "Placement letters-99.pdf",
//   },
//   {
//     matricNo: "21AA028448",
//     url: "https://dl.dropboxusercontent.com/scl/fi/iosatrb0l5g11j1p95jka/Placement-letters-122.pdf?rlkey=r95jbehzq2j19zojpwemwcxaj&dl=0",
//     fileName: "Placement letters-122.pdf",
//   },
//   {
//     matricNo: "23CN033769",
//     url: "https://dl.dropboxusercontent.com/scl/fi/lzxk817g7uusadhqpwffp/Placement-letters-106.pdf?rlkey=fyxlnlf11n2o52qrvi9ufyobb&dl=0",
//     fileName: "Placement letters-106.pdf",
//   },
//   {
//     matricNo: "22AF030647",
//     url: "https://dl.dropboxusercontent.com/scl/fi/gtcl6dbqniyhvwltimbvt/Placement-letters-11.pdf?rlkey=uehvz2i9nl5wasvyv6z07sywy&dl=0",
//     fileName: "Placement letters-11.pdf",
//   },
//   {
//     matricNo: "22BE030774",
//     url: "https://dl.dropboxusercontent.com/scl/fi/k104ye68d06b6sedjepmk/Placement-letters-124.pdf?rlkey=0h1p7h32rj58ah8w5tn5px3yf&dl=0",
//     fileName: "Placement letters-124.pdf",
//   },
//   {
//     matricNo: "22CK031256",
//     url: "https://dl.dropboxusercontent.com/scl/fi/nwrwuc8tfofa9lvm1qvik/Placement-letters-13.pdf?rlkey=ab9wq5igweffxqbivv4abqzc5&dl=0",
//     fileName: "Placement letters-13.pdf",
//   },
//   {
//     matricNo: "23BG033080",
//     url: "https://dl.dropboxusercontent.com/scl/fi/qhozn3ex23p2gvczfl7ji/Placement-letters-6.pdf?rlkey=2naigbik62o6eed47imo1esuq&dl=0",
//     fileName: "Placement letters-6.pdf",
//   },
//   {
//     matricNo: "23PCA02566",
//     url: "https://dl.dropboxusercontent.com/scl/fi/4ws14t1zu1g5gspghv4sh/Placement-letters-15.pdf?rlkey=ndvs7my1r2cqwryrifl6e32km&dl=0",
//     fileName: "Placement letters-15.pdf",
//   },
//   {
//     matricNo: "23CB033970",
//     url: "https://dl.dropboxusercontent.com/scl/fi/k8wpza2v1k0l0m41ojnlt/Placement-letters-20.pdf?rlkey=eeobzdeopeckt9xvbiew4ncft&dl=0",
//     fileName: "Placement letters-20.pdf",
//   },
//   {
//     matricNo: "22AG030506",
//     url: "https://dl.dropboxusercontent.com/scl/fi/wons212n3arc8eg7z3pad/Placement-letters-21.pdf?rlkey=uxijwfco4wpea1bertxlev1x1&dl=0",
//     fileName: "Placement letters-21.pdf",
//   },
//   {
//     matricNo: "23PCP02596",
//     url: "https://dl.dropboxusercontent.com/scl/fi/6sfzmziolnbmpzw5sdkob/Placement-letters-23.pdf?rlkey=j6vmqnpei3d4u1emfokm5am92&dl=0",
//     fileName: "Placement letters-23.pdf",
//   },
//   {
//     matricNo: "23PCP02601",
//     url: "https://dl.dropboxusercontent.com/scl/fi/kqp25dpr7zv0mt2ervs9b/Placement-letters-25.pdf?rlkey=3m1dnl7uk6n62o75x7s0l1bpv&dl=0",
//     fileName: "Placement letters-25.pdf",
//   },
//   {
//     matricNo: "23PCQ02651",
//     url: "https://dl.dropboxusercontent.com/scl/fi/jw6ttbbc8ajrdjwnxh6i4/Placement-letters-26.pdf?rlkey=qcpof7x6kdxxqdicmshp8o5no&dl=0",
//     fileName: "Placement letters-26.pdf",
//   },
//   {
//     matricNo: "23CQ033958",
//     url: "https://dl.dropboxusercontent.com/scl/fi/5x0tsp68iw1zctn12zr84/Placement-letters-30.pdf?rlkey=ysxy96r76yfdox8tv2y71qslh&dl=0",
//     fileName: "Placement letters-30.pdf",
//   },
//   {
//     matricNo: "23BB032508",
//     url: "https://dl.dropboxusercontent.com/scl/fi/v5g79qjyoctuwq4eir7gl/Placement-letters-38.pdf?rlkey=oxwtmzxy8whw36d37s7vy9jzf&dl=0",
//     fileName: "Placement letters-38.pdf",
//   },
//   {
//     matricNo: "23CP033902",
//     url: "https://dl.dropboxusercontent.com/scl/fi/8dgi3izutzcpb9u0xvrpn/Placement-letters-42.pdf?rlkey=ri0uhfw0sc7kbopzgil8q3ott&dl=0",
//     fileName: "Placement letters-42.pdf",
//   },
//   {
//     matricNo: "23CN033783",
//     url: "https://dl.dropboxusercontent.com/scl/fi/13gnbz1rnoi8g84lj0pws/Placement-letters-45.pdf?rlkey=30qb70yfcjmqtnhn0h4nlil6c&dl=0",
//     fileName: "Placement letters-45.pdf",
//   },
//   {
//     matricNo: "23BB032518",
//     url: "https://dl.dropboxusercontent.com/scl/fi/b8lmbhty20c22g37a7vo0/Placement-letters-51.pdf?rlkey=t794px99nazq610kk85dh5c3u&dl=0",
//     fileName: "Placement letters-51.pdf",
//   },
//   {
//     matricNo: "23CG034076",
//     url: "https://dl.dropboxusercontent.com/scl/fi/5i1iqpy0zq1ohrccj65rr/Placement-letters-54.pdf?rlkey=a6it1s0s55mf6yactfknf1eik&dl=0",
//     fileName: "Placement letters-54.pdf",
//   },
//   {
//     matricNo: "22AF030702",
//     url: "https://dl.dropboxusercontent.com/scl/fi/asi3b055zlez5gwuwon25/Placement-letters-69.pdf?rlkey=uhb7p38mxq6iyb7ff4xrot6jz&dl=0",
//     fileName: "Placement letters-69.pdf",
//   },
//   {
//     matricNo: "22AH030195",
//     url: "https://dl.dropboxusercontent.com/scl/fi/5sid9chwkcbbsjt00pcbf/Placement-letters-86.pdf?rlkey=zp1u4xgx8qrp5qirdug6sey1g&dl=0",
//     fileName: "Placement letters-86.pdf",
//   },
//   {
//     matricNo: "23AF032940",
//     url: "https://dl.dropboxusercontent.com/scl/fi/80b2ggaq5eoer1nwodvwk/Placement-letters-72.pdf?rlkey=pzwg77hu4y6bqlq3ez8f8njc7&dl=0",
//     fileName: "Placement letters-72.pdf",
//   },
//   {
//     matricNo: "22ck031258",
//     url: "https://dl.dropboxusercontent.com/scl/fi/o45ygszun6q35vfviw7cb/Placement-letters-80.pdf?rlkey=towf1l1esga4nmid8qlrtfmlt&dl=0",
//     fileName: "Placement letters-80.pdf",
//   },
//   {
//     matricNo: "23AH032355",
//     url: "https://dl.dropboxusercontent.com/scl/fi/6r45b2h6ol0n8zfrelmmf/Placement-letters-84.pdf?rlkey=f72vovukbvydd5rbey85ch9zi&dl=0",
//     fileName: "Placement letters-84.pdf",
//   },
//   {
//     matricNo: "22AH030224",
//     url: "https://dl.dropboxusercontent.com/scl/fi/y0ff44nyd7kf2nw8522lw/Placement-letters-88.pdf?rlkey=62k83wncc4wvy0738niuqg15l&dl=0",
//     fileName: "Placement letters-88.pdf",
//   },
//   {
//     matricNo: "22ck031379",
//     url: "https://dl.dropboxusercontent.com/scl/fi/0pbt9h71en4i979vezmsr/Placement-letters-131.pdf?rlkey=kg67qr09m0zl2jfseqkxlich9&dl=0",
//     fileName: "Placement letters-131.pdf",
//   },
//   {
//     matricNo: "20CM027760",
//     url: "https://dl.dropboxusercontent.com/scl/fi/3cnuuz2mi6lod5h57lu13/Placement-letters-133.pdf?rlkey=nskd9sjgy1ecqzpw526qj32ox&dl=0",
//     fileName: "Placement letters-133.pdf",
//   },
//   {
//     matricNo: "240000024",
//     url: "https://dl.dropboxusercontent.com/scl/fi/bmuh52pbmjich8skk8cy3/Placement-letters-16.pdf?rlkey=cqnejw2p85eaowi1x8xwqcgrx&dl=0",
//     fileName: "Placement letters-16.pdf",
//   },
//   {
//     matricNo: "23AK032410",
//     url: "https://dl.dropboxusercontent.com/scl/fi/f6ljw1r216hocwgq6b9ki/Placement-letters-2.pdf?rlkey=wz496tyqmgdzdjpw4geys4x6k&dl=0",
//     fileName: "Placement letters-2.pdf",
//   },
//   {
//     matricNo: "22cm031416",
//     url: "https://dl.dropboxusercontent.com/scl/fi/jaiv8l38vnc5t8athppm3/Placement-letters-4.pdf?rlkey=g1rd44mu8mjd3zjd4t7i0pl28&dl=0",
//     fileName: "Placement letters-4.pdf",
//   },
//   {
//     matricNo: "22BE040763",
//     url: "https://dl.dropboxusercontent.com/scl/fi/76dtlcffkwqbk7s1wcjy0/Placement-letters-8.pdf?rlkey=l0z6705xqcm140dj5otnmfbm2&dl=0",
//     fileName: "Placement letters-8.pdf",
//   },
//   {
//     matricNo: "23CN033805",
//     url: "https://dl.dropboxusercontent.com/scl/fi/iby27knio4pfduqzrrxjk/Placement-letters-17.pdf?rlkey=k7ctt6z53v7pco5zxm7r641h2&dl=0",
//     fileName: "Placement letters-17.pdf",
//   },
//   {
//     matricNo: "22CB031765",
//     url: "https://dl.dropboxusercontent.com/scl/fi/pv4dovhz6vgyk5ikltfjv/Placement-letters-18.pdf?rlkey=6gug7gfmb7mi87slqiw091gb3&dl=0",
//     fileName: "Placement letters-18.pdf",
//   },
//   {
//     matricNo: "23CG034129",
//     url: "https://dl.dropboxusercontent.com/scl/fi/azhh1kzoct13eb8ztumsj/Placement-letters-58.pdf?rlkey=jxs5jdd8kfzml2ik5z3cm6rrw&dl=0",
//     fileName: "Placement letters-58.pdf",
//   },
//   {
//     matricNo: "23CG034069",
//     url: "https://dl.dropboxusercontent.com/scl/fi/xvdgwq8bx39oy2ewep55y/Placement-letters-59.pdf?rlkey=pqysxnfg4m8rww9cq874e0abu&dl=0",
//     fileName: "Placement letters-59.pdf",
//   },
//   {
//     matricNo: "21AH028870",
//     url: "https://dl.dropboxusercontent.com/scl/fi/fsjajtsp5v5efjwumqxzo/Placement-letters-70.pdf?rlkey=s5utsk7upjb3jxd9xcp9xwc70&dl=0",
//     fileName: "Placement letters-70.pdf",
//   },
//   {
//     matricNo: "22CK031216",
//     url: "https://dl.dropboxusercontent.com/scl/fi/2tg81tdh16m8zk9qytreu/Placement-letters-73.pdf?rlkey=dql7qv7lf9xqhgto13s421n4e&dl=0",
//     fileName: "Placement letters-73.pdf",
//   },
//   {
//     matricNo: "23CQ033953",
//     url: "https://dl.dropboxusercontent.com/scl/fi/uruadpbwahgcodpzzad0h/Placement-letters-29.pdf?rlkey=vyrikis8v23ayyk7uhbtc6o6p&dl=0",
//     fileName: "Placement letters-29.pdf",
//   },
//   {
//     matricNo: "23AF032869",
//     url: "https://dl.dropboxusercontent.com/scl/fi/h6jdbk62hsq9e2wwxxuwl/Placement-letters-52.pdf?rlkey=jhps5d2zv5a6wpl32xc9ala2i&dl=0",
//     fileName: "Placement letters-52.pdf",
//   },
//   {
//     matricNo: "240000260",
//     url: "https://dl.dropboxusercontent.com/scl/fi/iun0c0yxu554pekwlckfh/Placement-letters-81.pdf?rlkey=4hzpz7725q8zfsw8umrdjj8x0&dl=0",
//     fileName: "Placement letters-81.pdf",
//   },
//   {
//     matricNo: "23PCQ02661",
//     url: "https://dl.dropboxusercontent.com/scl/fi/vw6azn5z9xtfbthy90iwz/Placement-letters-103.pdf?rlkey=eav145je0v67t5h5jol0i15x7&dl=0",
//     fileName: "Placement letters-103.pdf",
//   },
//   {
//     matricNo: "22AA030372",
//     url: "https://dl.dropboxusercontent.com/scl/fi/yv3tftk3jy6rcl4izj4ls/Placement-letters-104.pdf?rlkey=x9nkblo16lr72bxvlqh6q3bl7&dl=0",
//     fileName: "Placement letters-104.pdf",
//   },
//   {
//     matricNo: "23BB032463",
//     url: "https://dl.dropboxusercontent.com/scl/fi/djb8dkf8k4mermvkyerre/Placement-letters-111.pdf?rlkey=lp4crdczs0hl6b9ezk5dvkxc6&dl=0",
//     fileName: "Placement letters-111.pdf",
//   },
//   {
//     matricNo: "22CB031770",
//     url: "https://dl.dropboxusercontent.com/scl/fi/by8t6le769oafwaggoofh/Placement-letters-95.pdf?rlkey=5dn6ltmasopxuktm36qmlyt20&dl=0",
//     fileName: "Placement letters-95.pdf",
//   },
//   {
//     matricNo: "23CI033206",
//     url: "https://dl.dropboxusercontent.com/scl/fi/9lpx5gb351zp37fpk6d57/Placement-letters-97.pdf?rlkey=6wbo67zxu026fk89is9wj62s7&dl=0",
//     fileName: "Placement letters-97.pdf",
//   },
//   {
//     matricNo: "21AF028586",
//     url: "https://dl.dropboxusercontent.com/scl/fi/jz805tjyiwhc30rn7d8fm/Placement-letters-113.pdf?rlkey=idij2oevqq09krfj4fxjhjjdg&dl=0",
//     fileName: "Placement letters-113.pdf",
//   },
//   {
//     matricNo: "23CP033910",
//     url: "https://dl.dropboxusercontent.com/scl/fi/r25uggbusfgyitayn83q9/Placement-letters-119.pdf?rlkey=uemk3hl3rjlcu9uwaxbpox5l2&dl=0",
//     fileName: "Placement letters-119.pdf",
//   },
//   {
//     matricNo: "21CD030045",
//     url: "",
//     fileName: "Placement letters-123.pdf",
//   },
//   {
//     matricNo: "21BG028808",
//     url: "https://dl.dropboxusercontent.com/scl/fi/nhrsn26buqlzrln376sb0/Placement-letters-129.pdf?rlkey=bg47u5x5yurxk68a31e25hwrr&dl=0",
//     fileName: "Placement letters-129.pdf",
//   },
//   {
//     matricNo: "22AF030636",
//     url: "https://dl.dropboxusercontent.com/scl/fi/hg02i7hv8g8x6pwwgbpgm/Placement-letters-136.pdf?rlkey=lks288igny5ljwq91xfsr3js9&dl=0",
//     fileName: "Placement letters-136.pdf",
//   },
//   {
//     matricNo: "22AA030429",
//     url: "https://dl.dropboxusercontent.com/scl/fi/ze96dv5xbcztm8auu710y/Placement-letters-3.pdf?rlkey=ff5ajvqsp69r6ad1h67gvgaep&dl=0",
//     fileName: "Placement letters-3.pdf",
//   },
//   {
//     matricNo: "23PCP02606",
//     url: "https://dl.dropboxusercontent.com/scl/fi/4bintdnaakrqg0x3je4uu/Placement-letters-22.pdf?rlkey=g50hddnp7hvat0vnedrwqba9z&dl=0",
//     fileName: "Placement letters-22.pdf",
//   },
//   {
//     matricNo: "23PCQ02656",
//     url: "https://dl.dropboxusercontent.com/scl/fi/ji75c29chjy76l7nssg98/Placement-letters-28.pdf?rlkey=htejg4016x07a6gmc7ktxu86r&dl=0",
//     fileName: "Placement letters-28.pdf",
//   },
//   {
//     matricNo: "23CO033917",
//     url: "https://dl.dropboxusercontent.com/scl/fi/wifv02ri4je4l3e9hbbbs/Placement-letters-31.pdf?rlkey=2fb7dgwehhj6hkt2m52sz7d50&dl=0",
//     fileName: "Placement letters-31.pdf",
//   },
//   {
//     matricNo: "22AC030604",
//     url: "https://dl.dropboxusercontent.com/scl/fi/93anvale6orzq7xu8echr/Placement-letters-5.pdf?rlkey=3zm1il7fkcceckrsxbsku3016&dl=0",
//     fileName: "Placement letters-5.pdf",
//   },
//   {
//     matricNo: "23AAA032593",
//     url: "https://dl.dropboxusercontent.com/scl/fi/v4oq3ndsw64aaxo0eet1l/Placement-letters-10.pdf?rlkey=zpkjlsovdw8ikbrxi5n1mvwuw&dl=0",
//     fileName: "Placement letters-10.pdf",
//   },
//   {
//     matricNo: "21AH028874",
//     url: "https://dl.dropboxusercontent.com/scl/fi/7j8ciefme8pegq0ladwpd/Placement-letters-7.pdf?rlkey=l6yyxwyel4adae5tqrpfqlgjj&dl=0",
//     fileName: "Placement letters-7.pdf",
//   },
//   {
//     matricNo: "23CP033892",
//     url: "https://dl.dropboxusercontent.com/scl/fi/ucgj2txngg51iq0la8wc4/Placement-letters-33.pdf?rlkey=loye7kyq3c66bthzo9oz1bpbr&dl=0",
//     fileName: "Placement letters-33.pdf",
//   },
//   {
//     matricNo: "23CB034003",
//     url: "https://dl.dropboxusercontent.com/scl/fi/ktjz9dlo9wod15mbqf6uq/Placement-letters-53.pdf?rlkey=imyp6gdrl14zkm94nfxui1y77&dl=0",
//     fileName: "Placement letters-53.pdf",
//   },
//   {
//     matricNo: "23cp033907",
//     url: "https://dl.dropboxusercontent.com/scl/fi/zzfdzmolw2s4hviqqwfcp/Placement-letters-55.pdf?rlkey=ngfaxlb3qr8mk1i0j1snynntb&dl=0",
//     fileName: "Placement letters-55.pdf",
//   },
//   {
//     matricNo: "22ck031352",
//     url: "https://dl.dropboxusercontent.com/scl/fi/qqzv4y0zn4ois124lkkck/Placement-letters-75.pdf?rlkey=95d9xg911m2xxus22fcmqh9lb&dl=0",
//     fileName: "Placement letters-75.pdf",
//   },
//   {
//     matricNo: "22CL032079",
//     url: "https://dl.dropboxusercontent.com/scl/fi/lld9xii34n8x5sgmej1ud/Placement-letters-77.pdf?rlkey=lur6609dnceimmd4m7z7044pi&dl=0",
//     fileName: "Placement letters-77.pdf",
//   },
//   {
//     matricNo: "23PCQO2662",
//     url: "https://dl.dropboxusercontent.com/scl/fi/yml537b4x4nabfedrw4xl/Placement-letters-79.pdf?rlkey=beufojqyjjzc6rc5xm9ponry7&dl=0",
//     fileName: "Placement letters-79.pdf",
//   },
//   {
//     matricNo: "23BE033018",
//     url: "https://dl.dropboxusercontent.com/scl/fi/tl3wia0plsz0rpl1go4qc/Placement-letters-98.pdf?rlkey=htp4gm1zvfb2kaq8af7mk9v09&dl=0",
//     fileName: "Placement letters-98.pdf",
//   },
//   {
//     matricNo: "21BE028720",
//     url: "https://dl.dropboxusercontent.com/scl/fi/czu4udgjsnhaekwlyqa2j/Placement-letters-101.pdf?rlkey=sxeatjp0a0ab4ahhb774kn746&dl=0",
//     fileName: "Placement letters-101.pdf",
//   },
//   {
//     matricNo: "23GB033101",
//     url: "https://dl.dropboxusercontent.com/scl/fi/0zyj26wb1n4qk50hti7j0/Placement-letters-118.pdf?rlkey=hmruc5tctdd11tjq25i8ussx9&dl=0",
//     fileName: "Placement letters-118.pdf",
//   },
//   {
//     matricNo: "22AH030222",
//     url: "https://dl.dropboxusercontent.com/scl/fi/v9cdvx2kgbk7fynj5xlz2/Placement-letters-121.pdf?rlkey=z9bag4k3tqkee19360gtngcyk&dl=0",
//     fileName: "Placement letters-121.pdf",
//   },
//   {
//     matricNo: "21CO029705",
//     url: "https://dl.dropboxusercontent.com/scl/fi/8cunj6hh6iw3sm2yctduk/Placement-letters-132.pdf?rlkey=hsn0gtltocnbwjatbofn6uazx&dl=0",
//     fileName: "Placement letters-132.pdf",
//   },
//   {
//     matricNo: "23BE033024",
//     url: "https://dl.dropboxusercontent.com/scl/fi/mhu1rdoqy7ayty888cocn/Placement-letters-35.pdf?rlkey=9zedt50yrm88gdz68eu4vmkpo&dl=0",
//     fileName: "Placement letters-35.pdf",
//   },
//   {
//     matricNo: "23AI032432",
//     url: "https://dl.dropboxusercontent.com/scl/fi/b4x2hsjeq8qs8l1bgevyh/Placement-letters-87.pdf?rlkey=sivplod2m213x2ajzj26ntmbu&dl=0",
//     fileName: "Placement letters-87.pdf",
//   },
//   {
//     matricNo: "23PAC02549",
//     url: "https://dl.dropboxusercontent.com/scl/fi/9u01u50kipcugzdc6xxa4/Placement-letters-125.pdf?rlkey=ksr73ws92p3zqwanqowl0x18s&dl=0",
//     fileName: "Placement letters-125.pdf",
//   },
//   {
//     matricNo: "20CJ027420",
//     url: "https://dl.dropboxusercontent.com/scl/fi/s72eyws18xut3o7gao4n3/Placement-letters-126.pdf?rlkey=pwqs4sa5g0454nd89l6j4eao7&dl=0",
//     fileName: "Placement letters-126.pdf",
//   },
//   {
//     matricNo: "20CK027610",
//     url: "https://dl.dropboxusercontent.com/scl/fi/xmbd2cine88uwyvsy37y8/Placement-letters-127.pdf?rlkey=61jq8eoefa5fnypo8wgc4kffc&dl=0",
//     fileName: "Placement letters-127.pdf",
//   },
//   {
//     matricNo: "21AF028649",
//     url: "https://dl.dropboxusercontent.com/scl/fi/57cknpy4hn1kpsbirx2ki/Placement-letters-135.pdf?rlkey=4s5tvpuhq8ucquwrvilftojo7&dl=0",
//     fileName: "Placement letters-135.pdf",
//   },
//   {
//     matricNo: "240000568",
//     url: "https://dl.dropboxusercontent.com/scl/fi/9q2hwv2ilvva5u6c2g3jh/Placement-letters-46.pdf?rlkey=pqftn0g3cyag0eiay63rdi4tu&dl=0",
//     fileName: "Placement letters-46.pdf",
//   },
//   {
//     matricNo: "22AF030681",
//     url: "https://dl.dropboxusercontent.com/scl/fi/vtizxwf79i7jaepj53s0k/Placement-letters-67.pdf?rlkey=t77fxnnuv4v4g1o46gy4n3quy&dl=0",
//     fileName: "Placement letters-67.pdf",
//   },
//   {
//     matricNo: "22CI031053",
//     url: "https://dl.dropboxusercontent.com/scl/fi/ojr352hbjuqzcb6z2gxha/Placement-letters-49.pdf?rlkey=t3oaxdj1ajngjbxdqtc5a72wx&dl=0",
//     fileName: "Placement letters-49.pdf",
//   },
//   {
//     matricNo: "22BB030323",
//     url: "https://dl.dropboxusercontent.com/scl/fi/lnxbmmkug3nw2qb7422cd/Placement-letters-68.pdf?rlkey=d91wijszf0hut6zwplq0q1ydu&dl=0",
//     fileName: "Placement letters-68.pdf",
//   },
//   {
//     matricNo: "22AA030379",
//     url: "https://dl.dropboxusercontent.com/scl/fi/p4lr1tu0rtjmaq85yava5/Placement-letters-78.pdf?rlkey=cdh4q2g8iwey13q3c5r3ii9o5&dl=0",
//     fileName: "Placement letters-78.pdf",
//   },
//   {
//     matricNo: "23AH032354",
//     url: "https://dl.dropboxusercontent.com/scl/fi/tlrbun10ukly545c4fe1l/Placement-letters-90.pdf?rlkey=brygeu5af708bz0hner2axvce&dl=0",
//     fileName: "Placement letters-90.pdf",
//   },
//   {
//     matricNo: "23AA032598",
//     url: "https://dl.dropboxusercontent.com/scl/fi/i6a3zgb1ig0vjmw68xrul/Placement-letters-91.pdf?rlkey=9c15lflfgwou5bydj95ooetki&dl=0",
//     fileName: "Placement letters-91.pdf",
//   },
//   {
//     matricNo: "23CG034121",
//     url: "https://dl.dropboxusercontent.com/scl/fi/abw6i9aulmk9b6t2t8845/Placement-letters-92.pdf?rlkey=p8to3oouptqhcaxgsv05l4nir&dl=0",
//     fileName: "Placement letters-92.pdf",
//   },
//   {
//     matricNo: "22BG030863",
//     url: "https://dl.dropboxusercontent.com/scl/fi/xqmd0s9w056ev2goyj543/Placement-letters-115.pdf?rlkey=xibfx2yh0zp2vwhlm0slcaxtr&dl=0",
//     fileName: "Placement letters-115.pdf",
//   },
//   {
//     matricNo: "21cd030076",
//     url: "https://dl.dropboxusercontent.com/scl/fi/4p2qxbmct7n58sg19ahqp/Placement-letters-128.pdf?rlkey=8lte1g1jwirnre2k9vwjgnykt&dl=0",
//     fileName: "Placement letters-128.pdf",
//   },
//   {
//     matricNo: "22CM031414",
//     url: "https://dl.dropboxusercontent.com/scl/fi/15elg0w418ah2hldv2b6r/Placement-letters-134.pdf?rlkey=o58vijdtf82fhipe66ol0ost1&dl=0",
//     fileName: "Placement letters-134.pdf",
//   },
//   {
//     matricNo: "22CB031750",
//     url: "https://dl.dropboxusercontent.com/scl/fi/39tcl49w5u8spy222ff3c/Placement-letters-19.pdf?rlkey=pvwdb4z1lv4btf6hhj19507i2&dl=0",
//     fileName: "Placement letters-19.pdf",
//   },
//   {
//     matricNo: "23CG034068",
//     url: "https://dl.dropboxusercontent.com/scl/fi/uvuibn2snr35eiprge9n4/Placement-letters-9.pdf?rlkey=ii7z9v6gan1u8n3bgbiwl579h&dl=0",
//     fileName: "Placement letters-9.pdf",
//   },
// ];
const placementLetters = [
  {
    matricNo: "230CG034136",
  },
];
export async function approve(): Promise<string[]> {
  const table = base("Applications");
  const updatedRecordIds: string[] = [];

  // Process each placement letter
  for (const letter of placementLetters) {
    try {
      // Step 1: Find the record ID for the student
      const records = await table
        .select({
          maxRecords: 1,
          filterByFormula: `{Matric Number} = "${letter.matricNo}"`,
        })
        .firstPage();

      if (records.length === 0) {
        console.warn(`No record found for student: ${letter.matricNo}`);
        continue;
      }

      const recordId = records[0].id;

      await table.update(recordId, {
        "Application Status": "Approved",
      });

      console.log(`Updated record for ${letter.matricNo}`);
      updatedRecordIds.push(recordId);
    } catch (error) {
      console.error(`Error updating record for ${letter.matricNo}:`, error);
    }
  }

  return updatedRecordIds;
}
