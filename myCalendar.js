SY=365.2587565; //solar year
LM=29.53058795; //lunar month
MO=1954168.0506; //beginning of 0 ME
SE2=1217; //start of second era
SE3=1312; //start of third era
SK=-1; //start of known Myanmar years
SG=2361222;//Gregorian start in English calendar (1752/Sep/14)
BGNTG=1100;//start of Thingyan
//-------------------------------------------------------------------------
//Julian date to Gregorian date
//input: (jd=julian date)
//output: Gregorian date where,
//(y=year, m=month, d=day, h=hour, n=minute, s=second)
function j2g(jd) {
 var j,jf,y,d,m,h,n,s;
 j=Math.floor(jd+0.5); jf=jd+0.5-j; j-=1721119;
 y=Math.floor((4*j-1)/146097); j=4*j-1-146097*y; d=Math.floor(j/4);
 j=Math.floor((4*d+3)/1461); d=4*d+3-1461*j;
 d=Math.floor((d+4)/4); m=Math.floor((5*d-3)/153); d=5*d-3-153*m;
 d=Math.floor((d+5)/5); y=100*y+j;
 if(m<10) {m+=3;}
 else {m-=9; y=y+1;}		
 jf*=24; h=Math.floor(jf); jf=(jf-h)*60; n=Math.floor(jf); s=(jf-n)*60;
 return {y:y,m:m,d:d,h:h,n:n,s:s};
}
//-------------------------------------------------------------------------
//Julian date to Julian Calendar
//input: (jd=julian date)
//output: Julian calendar where,
//(y=year, m=month, d=day, h=hour, n=minute, s=second)
function j2jc(jd) {
	var z,jf,b,c,f,e,d,y,m,h,n,s;
	z=Math.floor(jd+0.5); jf=jd+0.5-z;
	b=z+1524; c=Math.floor((b-122.1)/365.25); f=Math.floor(365.25*c);
	e=Math.floor((b-f)/30.6001); m=(e>13)?(e-13):(e-1);
	d=b-f-Math.floor(30.6001*e); y=m<3?(c-4715):(c-4716);
	jf*=24; h=Math.floor(jf); jf=(jf-h)*60; n=Math.floor(jf); s=(jf-n)*60;
	return {y:y,m:m,d:d,h:h,n:n,s:s};
}
//-------------------------------------------------------------------------
//Julian date to English Calendar
//input: (jd=julian date)
//output: English calendar where,
//(y=year, m=month, d=day, h=hour, n=minute, s=second)
function j2e(jd) {
	var E;
	if(jd>=SG) E=j2g(jd);
	else E=j2jc(jd);
	return E;
}
//-------------------------------------------------------------------------
//Gregorian date to Julian day number
//input: (gy: year, gm: month, gd: day)
//output: Julian day number
function g2j(gy,gm,gd) {
	var a,y,m;
	a=Math.floor((14-gm)/12); y=gy+4800-a; m=gm+(12*a)-3;
	return (gd+Math.floor((153*m+2)/5)+(365*y)+Math.floor(y/4)
		-Math.floor(y/100)+Math.floor(y/400)-32045);
}
//-------------------------------------------------------------------------
//Julian calendar date to Julian day number
//input: (jcy: year, jcm: month, jcd: day)
//output: Julian day number
function jc2j(jcy,jcm,jcd) {
		var a,y,m;
		a=Math.floor((14-jcm)/12); y=jcy+4800-a; m=jcm+(12*a)-3;
		return (jcd+Math.floor((153*m+2)/5)+(365*y)+Math.floor(y/4)-32083);
}
//-------------------------------------------------------------------------
//English calendar date to Julian day number
//input: (ecy: year, ecm: month, ecd: day)
//output: (jd: Julian day number,
//gsf: gregorian skip, 1=true, 0=false)
function e2j(ecy,ecm,ecd) {
	var jd,gsf;
	gsf=0; jd=g2j(ecy,ecm,ecd); //Gregorian date to julian date
	if(jd<SG) { if(jd>(SG-12)){gsf=1; ecd=2;} jd=jc2j(ecy,ecm,ecd);}
	return {jd:jd,gsf:gsf};
}
//-------------------------------------------------------------------------
//အဂၤလိပ္ရက္စြဲမွ ျမန္မာရက္စြဲသုိ႔
//Julian date to Myanmar date
//input: (jd -julian date)
//output:  (my : year,
//myt :year type, 0=regular, 1=little watat, 2=big watat,
//watat : 1=watat, 0=regular,
//bw : big watat, 1=true, 0=false,
//myl: year length,
//mm: month,
//mmt: month type, 1=hnaung, 0= Oo,
//mml: month length,
//md: month day = 1 to 30,
//d: day =1 to 15,
//ms :moon status, 0: waxing, 1: full moon, 2: waning, 3: new moon,
//wd: week day, 0=sat, 1=sun, ..., 6=fri)
function j2m(jd) {
	var jdn,my,yo,dd,myl,mmt,t,s,c,mm,md,mml,ms,d,wd;
	jdn=Math.round(jd);//convert jd to jdn
	my=Math.floor((jdn-0.5-MO)/SY);//Myanmar year
	yo=chk_my(my);//check year
	dd=jdn-yo.tg1+1;//day count
	myl=354+yo.watat*30+yo.bw;//year length
	mmt=Math.floor((dd-1)/myl);//month type: Hnaung =1 or Oo = 0
	dd-=mmt*myl;//adjust day count
	t=Math.floor(myl/(dd+266));
	s=29.5+t*yo.bw/5; c=117+t*yo.bw*14/5;//get rate and offset
	dd+=t*266-(1-t)*(myl-266);//modify day count
	mm=Math.floor((dd+c)/s);//month
	md=dd-Math.floor(s*mm-c-0.1);//day
	mm=(mm%16); mm-=12*Math.floor(mm/13); //correct month number
	mml=30-mm%2;//month length
	if(mm==3) mml+=yo.bw;//adjust if Nayon in big watat
	ms=Math.floor((md+1)/16)+Math.floor(md/16)+Math.floor(md/mml);
	d=md-15*Math.floor(md/16);//waxing or waning day
	wd=(jdn+2)%7;//week day
	return {my:my,myt:yo.myt,watat:yo.watat,bw:yo.bw,myl:myl,
	mm:mm,mmt:mmt,mml:mml,md:md,ms:ms,d:d,wd:wd};
}
//-------------------------------------------------------------------------
//Check watat (intercalary month) for 2nd or 3rd era
//input: (my -myanmar year)
//output:  (watat : intercalary month, 1=watat, 0=regular,
//ed : number of excess days,
//fm : full moon day of 2nd Waso)
function chk_watat(my) {
	var ed,NM,TA,TW,watat,WO,w2fm;
	ed=(SY*(my+3739))%LM; // excess day
	NM=(my>=SE3)?8:4;//months to check in advance
	TA=(SY/12-LM)*(12-NM); //threshold to adjust excess days
	TW=LM-(SY/12-LM)*NM; //threshold for watat
	if(ed<TA) ed+=LM;//adjust excess days
	watat=0; //initialize watat flag
	if((my==1344)||(my==1263)) watat=1; //exceptions
	else if((my==1345)||(my==1264)) watat=0;
	else if(ed>=TW) watat=1; 
	WO=4.5*LM-4/NM; // offset for Waso full moon
	w2fm=Math.round(SY*my+MO-ed+WO);
	if(my==1234) w2fm++; // exceptions
	else if(my==1261) w2fm--;
	else if(my==1377) w2fm++;
	return {watat:watat,ed:ed,fm:w2fm};
}
//-------------------------------------------------------------------------
//little watat years before 1217 in decending order
LWY = [1212,1210,1201,1196,1191,1185,1177,1172,1166,1161,1155,1153,1145,1136,
	1134,1126,1123,1117,1109,1104,1098,1090,1085,1079,1074,1069,1060,1058,1052,
	1044,1039,1033,1028,1022,1017,1012,1003,998,995,987,982,976,971,965,957,
	955,946,941,938,930,925,919,914,908,900,898,889,884,879,873,868,862,854,
	851,843,838,832,827,822,813,811,805,797,794,786,781,775,770,765,756,754,
	748,740,735,729,724,718,713,708,699,694,691,683,678,672,667,661,653,651,
	642,637,634,626,621,615,610,604,596,594,585,580,575,569,564,558,553,547,
	539,534,528,523,518,509,507,501,493,490,482,477,471,466,461,452,450,444,
	436,431,425,420,414,409,404,395,390,387,379,374,368,363,357,349,347,338,
	333,330,322,317,311,306,300,292,290,281,276,271,265,260,254,249,243,235,
	230,224,219,214,208,203,197,189,186,178,173,167,162,157,148,146,140,132,
	127,121,116,110,105,100,91,86,83,75,70,64,59,53,45,43,34,29,26,18,13,7,2,
	-9999];

//big watat years before 1217 in decending order
BWY = [1215,1207,1204,1199,1193,1188,1183,1180,1174,1169,1164,1158,1150,1147,
	1142,1139,1131,1128,1120,1115,1112,1107,1101,1096,1093,1088,1082,1077,1071,
	1066,1063,1055,1050,1047,1041,1036,1031,1025,1020,1014,1009,1006,1001,993,
	990,984,979,974,968,963,960,952,949,944,936,933,927,922,917,911,906,903,
	895,892,887,881,876,870,865,860,857,849,846,841,835,830,824,819,816,808,
	803,800,792,789,784,778,773,767,762,759,751,746,743,737,732,727,721,716,
	710,705,702,697,689,686,680,675,670,664,659,656,648,645,640,632,629,623,
	618,613,607,602,599,591,588,583,577,572,566,561,556,550,545,542,537,531,
	526,520,515,512,504,499,496,488,485,480,474,469,463,458,455,447,442,439,
	433,428,423,417,412,406,401,398,393,385,382,376,371,366,360,355,352,344,
	341,336,328,325,319,314,309,303,298,295,287,284,279,273,268,262,257,252,
	246,241,238,233,227,222,216,211,205,200,195,192,184,181,176,170,165,159,
	154,151,143,138,135,129,124,119,113,108,102,97,94,89,81,78,72,67,62,56,51,
	48,40,37,32,24,21,15,10,5,-9999];
//-------------------------------------------------------------------------
//Check Myanmar Year 
//input: (my -myanmar year)
//output:  (myt :year type, 0=regular, 1=little watat, 2=big watat,
//watat : 1=watat, 0=regular,
//bw : big watat, 1=true, 0=false,
//tg1 : the 1st day of Tagu)
function chk_my(my) {
	var y2,yd,y1,y2,myt,bw,watat,nd,tg1,li,bi,yc;
	if((my>=SE2)||(my<SK)) { y2=chk_watat(my); 
		yd=0;  do{ yd++; y1=chk_watat(my-yd); }while(y1.watat==0);
		watat=y2.watat;  myt=watat; bw=0; 
		if(watat) { nd=(y2.fm-y1.fm)%354; bw=Math.floor(nd/31); myt=bw+1;}
		tg1=y1.fm+354*yd-102;	} 
	else{ tg1=2398661; li=0; bi=0;
		for(yc=SE2-1;yc>=my;yc--) {
			if (yc==LWY[li]) { myt=1; watat=1; bw=0; li++; }
			else if (yc==BWY[bi]) { myt=2; watat=1; bw=1; bi++; }
			else {myt=0; watat=0; bw=0;}
			tg1-=354+30*watat+bw; } 	}
	return {myt:myt,watat:watat,bw:bw,tg1:tg1};
}
//-----------------------------------------------------------------------------
//Convert a number to string in the selected language
//input: (n=number, X: global variable that holds the language catalog)
//output: (s: string)
function n2s(n) { var r,s=""; n=Math.floor(n);   do{ r=n%10; n=Math.floor(n/10);  s=X[r.toString()]+s; }while(n>0);  return s; }
//-------------------------------------------------------------------------
//Gregorian date to Julian date
//input: (gy=year, gm=month, gd=day, h=hour, n=minute, s=second)
//output: (julian date)
function g2jd(gy,gm,gd,h,n,s) {
 a=Math.floor((14-gm)/12); y=gy+4800-a; m=gm+(12*a)-3;
 jdn=gd+Math.floor((153*m+2)/5)+(365*y)+Math.floor(y/4)
  -Math.floor(y/100)+Math.floor(y/400)-32045;
 return (jdn+(h-12)/24+n/1440+s/86400);
 }
//-------------------------------------------------------------------------
//ျမန္မာရက္စြဲမွ အဂၤလိပ္ရက္စြဲသုိ႔
//Myanmar date to Julian date
//input:  (my : year,
//mm: month,
//mmt: month type, 1=hnaung, 0= Oo,
//ms :moon status, 0: waxing, 1: full moon, 2: waning, 3: new moon,
//d: day =1 to 15,)
//output: (jd -julian date)
function m2j(my,mm,mmt,ms,d) {
	yo=chk_my(my);//check year
	mml=30-mm%2;//month length
	if (mm==3) mml+=yo.bw;//adjust if Nayon in big watat
	m1=ms%2; m2=Math.floor(ms/2); md=m1*(15+m2*(mml-15))+(1-m1)*(d+15*m2);
	mm+=4 *Math.floor((16-mm)/16)+12*Math.floor((15-mm)/12);
	t=Math.floor(mm/13); s=29.5+t*yo.bw/5; c=117+t*yo.bw*14/5;
	dd=md +Math.floor(s*mm-c-0.1);
	myl=354+yo.watat*30+yo.bw;//year length
	dd+=(1-t)*(myl-266)-266* t;
	dd+=mmt*myl;//adjust day count
	return dd+yo.tg1-1;
}
//End of core
//-------------------------------------------------------------------------
//Output date string from Julian Date
//input: (jd=julian date)
//output: (date string)
function jd2date(jd) {
	emName=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
	atg=j2g(Math.round(jd));
	return ("0"+atg.d).slice(-2)+"-"+emName[atg.m-1]+"-"+atg.y;
}
//-------------------------------------------------------------------------
//Output date/time string from Julian Date
//input: (jd=julian date)
//output: (date/time string)
function jd2dateTime(jd) {
	emName=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
	atg=j2g(jd);
		return ("0"+atg.d).slice(-2)+"-"+emName[atg.m-1]+"-"
		+atg.y.toString()+" "+("0"+atg.h).slice(-2)+":"
		+("0"+atg.n).slice(-2)+":"+("0"+Math.round(atg.s)).slice(-2);
		
}
//-------------------------------------------------------------------------
//input: (mm=month, mml= length of month,md= day of month [0-30], wd= weekday)
//output: (sabbath, sabbatheve,yatyaza,pyathada,thamanyo,amyeittasote,
// warameittugyi,warameittunge,yatpote,thamaphyu,nagapor,yatyotema,
// mahayatkyan,shanyat,nagahle [0: west, 1: north, 2: east, 3: south])
function astro(mm,mml,md,wd) {
 var d,sabbath,sabbatheve,yatyaza,pyathada,thamanyo,amyeittasote;
 var warameittugyi,warameittunge,yatpote,thamaphyu,nagapor,yatyotema;
 var mahayatkyan,shanyat,nagahle,m1,wd1,wd2,wda,sya;
var yatdagon,yatkan,ladanthink,yetthaak,kattagu;
 if (mm<=0) mm=4;//first waso is considered waso
 
 d=md-15*Math.floor(md/16);//waxing or waning day [0-15]
 sabbath=0; if((md==8)||(md==15)||(md==23)||(md==mml)) sabbath=1;
 
 sabbatheve=0;if((md==7)||(md==14)||(md==22)||(md==(mml-1))) sabbatheve=1;
 
 yatyaza=0; m1=mm%4; wd1=Math.floor(m1/2)+4;
 wd2=((1-Math.floor(m1/2))+m1%2)*(1+2*(m1%2)); 
 if((wd==wd1)||(wd==wd2)) yatyaza=1;
 
 pyathada=0; 
 if((m1==1)&&(wd==0)) pyathada=1;
 if((m1==2)&&(wd==6)) pyathada=1;
 if((m1==1)&&(wd==5)) pyathada=2;
 if((m1==3)&&(wd==1)) pyathada=2;
 if((m1==0)&&(wd==3)) pyathada=2;
 if((m1==2)&&(wd==4)) pyathada=3;
 if((m1==3)&&(wd==2)) pyathada=3;
 if((m1==0)&&(wd==4)) pyathada=4;
 

 thamanyo=0; m1=mm-1-Math.floor(mm/9); wd1=(m1*2-Math.floor(m1/8))%7;
 wd2=(wd+7-wd1)%7; if(wd2<=1) thamanyo=1;
 
 amyeittasote=0; wda=[5,8,3,7,2,4,1]; if(d==wda[wd]) amyeittasote=1;
 
 warameittugyi=0; wda=[7,1,4,8,9,6,3]; if(d==wda[wd]) warameittugyi=1;
 
 warameittunge=0; wn=(wd+6)%7; if((12-d)==wn) warameittunge=1;
 
 yatpote=0; wda=[8,1,4,6,9,8,7]; if(d==wda[wd]) yatpote=1; 
 
 thamaphyu=0; wda=[1,2,6,6,5,6,7];  if(d==wda[wd]) thamaphyu=1;
 wda=[0,1,0,0,0,3,3]; if(d==wda[wd]) thamaphyu=1;
 if((d==4) && (wd==5)) thamaphyu=1;
 
 nagapor=0; wda=[26,21,2,10,18,2,21];  if(md==wda[wd]) nagapor=1;
 wda=[17,19,1,0,9,0,0]; if(md==wda[wd]) nagapor=1;
 if(((md==2) && (wd==1)) ||(((md==12)||(md==4)||(md==18)) && (wd==2)))nagapor=1;
 
 yatyotema=0; m1=(mm%2)?mm:((mm+9)%12); m1=(m1+4)%12+1; if(d==m1) yatyotema=1;
 
 mahayatkyan=0; m1=(Math.floor((mm%12)/2)+4)%6+1; if(d==m1) mahayatkyan=1;
 
 shanyat=0; sya=[8,8,2,2,9,3,3,5,1,4,7,4]; if(d==sya[mm-1]) shanyat=1;
 
 nagahle=Math.floor((mm%12)/3);
 
 yatkan=0;
 if((mm==1 || mm == 8)&&(wd==1)) yatkan=1;
 if((mm==2 || mm == 9)&&(wd==0)) yatkan=1;
 if((mm==3 || mm == 10)&&(wd==2)) yatkan=1;
 if((mm==4 || mm == 11)&&(wd==3)) yatkan=1;
 if((mm==5 || mm == 12)&&(wd==4)) yatkan=1;
 if((mm==6)&&(wd==5)) yatkan=1;
 if((mm==7)&&(wd==6)) yatkan=1;
 
 yatdagon=0;
if((mm==1)&&(wd==2)) yatdagon=1;
if((mm==2 || mm==6 || mm==10 || mm==11)&&(wd==5)) yatdagon=1;
if((mm==3 || mm==7)&&(wd==3)) yatdagon=1;
if((mm==4 || mm==12)&&(wd==1)) yatdagon=1;
if((mm==5 || mm==8 || mm==9)&&(wd==6)) yatdagon=1;

ladanthink=0; m1=mm%4;wda=[1,2,2,0,3,1,3]; if(m1==wda[wd]) ladanthink=1;

yetthaak=0; m1=mm%4;
 if((m1==1)&&(md==7 || md == 22)) yetthaak=1;
 if((m1==2)&&(md==8 || md == 23)) yetthaak=1;
 if((m1==3)&&(md==9 || md == 24)) yetthaak=1;
 if((m1==0)&&(md==10 || md == 25)) yetthaak=1;

 kattagu=0; wda=[8,1,4,9,8,5,3]; if(d==wda[wd]) kattagu=1;
 
 return {sabbath:sabbath,sabbatheve:sabbatheve,yatyaza:yatyaza,
 pyathada:pyathada,thamanyo:thamanyo,amyeittasote:amyeittasote,
 warameittugyi:warameittugyi,warameittunge:warameittunge,
 yatpote:yatpote,thamaphyu:thamaphyu,nagapor:nagapor,
 yatyotema:yatyotema,mahayatkyan:mahayatkyan, shanyat:shanyat,
 nagahle:nagahle,yatkan:yatkan,yatdagon:yatdagon,ladanthink:ladanthink,yetthaak:yetthaak,kattagu:kattagu};
}
//-------------------------------------------------------------------------
function Atat(jd){
var ky,mme,ja,kd;
ky = 0;
mme = ky-3739;
ja = SY*(mme)+MO;
kd = jd-ja;
return {kd:kd};
}
