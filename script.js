/* Product catalogue, OEM mapping & categories */
const DATA = {"categories":[{"id":"monitoring","name":"Patient Monitoring","blurb":"Multi-parameter monitors, pulse oximeters, BP & capnography","icon":"monitor"},{"id":"cardiology","name":"Cardiology & Diagnostics","blurb":"ECG machines, Holter recorders, spirometers & Dopplers","icon":"heart"},{"id":"respiratory","name":"Respiratory & Sleep","blurb":"BiPAP, CPAP, oxygen concentrators, nebulizers & suction","icon":"lung"},{"id":"infusion","name":"Infusion & Fluid","blurb":"Syringe & infusion pumps, fluid warmers, DVT pumps","icon":"drop"},{"id":"emergency","name":"Emergency & Resuscitation","blurb":"Defibrillators, AEDs & video laryngoscopes","icon":"bolt"},{"id":"surgical","name":"Surgical & OT","blurb":"Electrosurgical units, OT tables, lights & tourniquets","icon":"scalpel"},{"id":"maternal","name":"Maternal & Neonatal","blurb":"Fetal monitors & Dopplers, warmers, phototherapy","icon":"baby"},{"id":"poc","name":"Point-of-Care","blurb":"Thermometers, vein finders & bedside diagnostics","icon":"pulse"}],"products":[{"id":"mpm","cat":"monitoring","name":"Multi-Parameter Patient Monitor","subtitle":"8\"–12.1\" ICU / OT monitors for adult, pediatric & neonatal patients","image":"monitor_cms6000.jpg","featured":true,"models":["CMS6000","VD-8M","Hwatime XM-750","VD-9000B","VD-9000T","Yonker YK-8000C"],"tags":["ECG","NIBP","SpO2","Temp","IBP-ready"],"features":["8\" TFT colour display, multi-language interface","ECG, NIBP, SpO2, Pulse Rate, Respiration, Temperature & IBP (upgradable)","Up to 8-channel synchronous waveform display","96-hour graphic & tabular trends, 500 NIBP record storage","AC/DC built-in rechargeable lithium battery for uninterrupted monitoring"],"specs":{"Display":"8\" TFT colour LCD","ECG":"5 / 12 lead selectable","Heart rate":"Adult 15–300 bpm","NIBP":"Oscillometry, 10–270 mmHg","SpO2":"0–100%, accuracy ±2%","Temperature":"Dual-channel, 0–50 °C","Net weight":"3.9 kg"},"certs":["FDA","CE"]},{"id":"mindray-epm12","cat":"monitoring","name":"Mindray ePM12 Patient Monitor","subtitle":"12\" capacitive touchscreen with Masimo SET® SpO2","image":"monitor_epm12.png","featured":true,"models":["Mindray ePM12"],"brand":"Mindray","tags":["Touchscreen","Masimo SET®","Afib","IP44"],"features":["12\" multi-gesture capacitive touchscreen, intuitive UI","3/5-lead ECG, Masimo SET® SpO2, NIBP, Respiration, Temperature","Arrhythmia analysis with atrial fibrillation (Afib) detection","48 hours of full disclosure, trend, alarm & event storage","IP44 rated, medical-grade plastics for stringent cleaning"],"specs":{"Display":"12\" capacitive touch","Waveforms":"10","Weight":"10.6 lbs","Battery":"Li-ion 4500 mAh, ≥4 h","Recorder":"3-trace thermal (optional)","Connectivity":"HL7, DIAP"},"certs":["FDA","CE"]},{"id":"bpl-ultima","cat":"monitoring","name":"BPL Ultima Prime-D Monitor","subtitle":"12.1\" high-resolution monitor with ST analysis","image":null,"models":["BPL Ultima-Prime-D"],"brand":"BPL","tags":["ST analysis","Dual IBP","EtCO2-ready"],"features":["12.1\" TFT high-resolution display, optional touchscreen","Arrhythmia detection & ST analysis","ECG, RESP, digital SpO2, NIBP, Temp standard","Optional dual IBP, EtCO2, AGM, ICG & thermal recorder","BPL Medius+ central nursing station connectivity"],"specs":{"Display":"12.1\" TFT","Waveforms":"up to 10","Dimensions":"318 × 264 × 152 mm","Weight":"4.5 kg","Brand":"BPL"},"certs":["FDA","CE"]},{"id":"comen-monitors","cat":"monitoring","name":"Premium Bedside Monitors","subtitle":"Branded multi-para monitors from leading OEMs","image":"monitor_comen.png","featured":true,"models":["Contec CMS7000","Contec CMS8000","Contec CMS9000","Philips Goldway GS20","COMEN STAR8000E","Schiller Truscope-III","EDAN-X12"],"tags":["Multi-brand","ICU-grade"],"features":["12.1\" TFT colour displays, fanless anti-cross-infection design","All-round monitoring for adult, pediatric & neonate","Up to 8-channel waveform, HRV analysis, drug calculation","NIBP modes Manual/Auto/STAT with up to 4800 record storage","Central Monitoring System connectivity via Wi-Fi / wired"],"specs":{"Display":"12.1\" TFT","ECG":"3 / 5-lead","Arrhythmia":"71 events, 60 alarms","NIBP":"Oscillometry","Dimensions":"314 × 145 × 264 mm","Weight":"3.9 kg"},"certs":["FDA","CE"]},{"id":"oximeter-table","cat":"monitoring","name":"Tabletop Pulse Oximeter","subtitle":"Bench-top SpO2 monitoring with NIBP","image":null,"models":["CMS-70A","CMS5100"],"tags":["SpO2","NIBP","Trend"],"features":["TFT + LED display with plethysmogram & bar graph","SpO2 0–100% (1% resolution), PR 30–250 bpm","Reliable readings in weak-filling conditions","Built-in rechargeable Li-polymer battery","Real-time data transmission to PC"],"specs":{"Display":"TFT + LED, 320×240","SpO2 accuracy":"±2% (70–100%)","PR range":"30–250 bpm","Power":"AC 100–240 V","Weight":"1.5 kg (CMS5100)"},"certs":["FDA","CE"]},{"id":"oximeter-hand","cat":"monitoring","name":"Handheld Pulse Oximeter","subtitle":"Portable SpO2 for ward rounds & transport","image":null,"models":["Mindray PM60","Nellcor PM10N","Covidien Nellcor PM-100","Bionet Oxy9wave","CMS-60C","CMS60D1","VD-H200","VDBM-NT1C"],"tags":["Portable","PI","Rechargeable"],"features":["2.8\" colour display with SpO2, PR & PI","Suitable for adult, pediatric & neonatal patients","Adjustable audible & visual alarms","Up to 8 hours continuous working on rechargeable battery","Storage & USB/Bluetooth data upload to PC"],"specs":{"Screen":"2.8\" colour","SpO2":"0–100%, ±2%","PR":"30–250 bpm","PI":"0–20%","Battery":"Li-ion / AA options"},"certs":["FDA","CE"]},{"id":"oximeter-finger","cat":"monitoring","name":"Fingertip Pulse Oximeter","subtitle":"Compact spot-check SpO2 & pulse","image":null,"models":["BPL Smart-Oxy","CMS50D Pro","CMS50D"],"tags":["Fingertip","OLED","Spot-check"],"features":["0.96\" colour OLED, multi-direction display","SpO2 70–100% (±2%), PR 30–250 bpm","Low-power & auto standby","Adjustable brightness with PR sound prompt","Up to 20 hours of use on 2× AAA batteries"],"specs":{"Display":"0.96\" colour","SpO2":"0–100%, ±2%","PR":"30–250 bpm","Power":"2× AAA","Class":"Type BF applied part"},"certs":["FDA","CE"]},{"id":"abpm","cat":"monitoring","name":"Ambulatory BP Monitor","subtitle":"24-hour NIBP Holter for hypertension studies","image":null,"models":["CMS-ABPM50"],"tags":["24-hour","Adult/Ped/Neo","PC software"],"features":["24-hour ambulatory NIBP, up to 350 measurement records","Automatic & manual measurement, up to 300 manual records","HD colour TFT with trend graph & big-font modes","mmHg / kPa units, low-power & error prompts","PC software for trend, histogram & report printing"],"specs":{"Mode":"Upper-arm oscillometry","Interval":"15/30/60/120/240 min","Range":"0–290 mmHg","PR":"40–240 bpm","Power":"2× AA","Safety":"Type BF, defib-proof"},"certs":["FDA","CE"]},{"id":"etco2","cat":"monitoring","name":"EtCO2 Capnograph Monitor","subtitle":"Handheld sidestream & mainstream capnography","image":null,"models":["Contec CA10S (Sidestream)","Contec CA10M (Mainstream)"],"tags":["EtCO2","RR","SpO2"],"features":["End-tidal CO2 & respiration-rate measurement","SpO2 & pulse-rate measurement (CA10S)","Over-limit alarms for EtCO2, RR, SpO2 & PR","1.3\" true-colour LCD, compact & lightweight","For pre-hospital transport, ED, ICU, OT & neonatology"],"specs":{"EtCO2 range":"0–150 mmHg","Resolution":"1 mmHg","RR":"2–150 rpm","SpO2":"30–100% (CA10S)","Protection":"IPX2 (CA10M)"},"certs":["FDA","CE"]},{"id":"ecg","cat":"cardiology","name":"12-Lead ECG Machine","subtitle":"1 / 3 / 6 / 12-channel electrocardiographs","image":"ecg_vd1200e.jpg","featured":true,"models":["VD-300E","VD-600E","VD-1200E","CMS100G","CMS300G","CMS300GA","CMS600G","CMS1200G"],"tags":["12-lead","Thermal print","Auto-analysis"],"features":["12-lead synchronous sampling with digital signal processing","Thermal printer, 5.7\"–10.2\" colour touch + push-button","Auto measurement, calculation, analysis & waveform freezing","USB flash & SD memory, PC transmission via RS232/USB","Built-in rechargeable Li-ion battery, AC/DC conversion"],"specs":{"Leads":"12-lead synchronous","Input":"Floating & defibrillation protected","Frequency response":"0.05–150 Hz","CMRR":"≥100 dB","Sampling":"1000 Hz / 12-bit","Paper":"80 / 110 / 216 mm thermal"},"certs":["FDA","CE"]},{"id":"ecg-brand","cat":"cardiology","name":"Branded ECG Recorders","subtitle":"Bionet & BPL electrocardiographs","image":null,"models":["CardioCare2000","Genx-3","Cardio7","CARDIART-6208-View","Cardiart-9108","CARDIART-9108-D"],"tags":["Multi-brand","Clinical-grade"],"features":["Reliable 1/3/6/12-channel recording from trusted OEMs","Auto-interpretation & measurement of ECG parameters","Thermal printing with adjustable sensitivity & speed","Case memory & PC review software","Portable designs for ward, clinic & field use"],"specs":{"Leads":"up to 12-lead","Display":"LCD / colour","Recording":"Thermal","Brands":"Bionet, BPL"},"certs":["FDA","CE"]},{"id":"holter","cat":"cardiology","name":"ECG Holter Recorder","subtitle":"24–48 hour continuous ambulatory ECG","image":null,"models":["CMS-TLC6000 (48 h)","CMS-TLC5000 (24 h)"],"tags":["12-lead","48-hour","Afib analysis"],"features":["Standard 12-lead, continuous recording up to 48 hours","Flexible atrial-fibrillation & pacemaker analysis","10+ templates for premature beats, long interval & Afib","HRT, T-wave alternans, QTD, VCG & VLP analysis modules","Fast review with 5-min, 1-hour & whole-record HRV"],"specs":{"Lead":"Standard 12-lead","Record time":"24–48 h","CMRR":"≥60 dB","Scan speed":"25 mm/s ±5%","Interface":"USB 2.0"},"certs":["FDA","CE"]},{"id":"spirometer","cat":"cardiology","name":"Diagnostic Spirometer","subtitle":"Portable lung-function testing","image":null,"models":["CMS-SP80B","CMS-SP10"],"tags":["FVC","FEV1","PEF"],"features":["Measures FVC, FEV1, FEV1/FVC, PEF, FEF25/50/75","Flow-volume & volume-time chart display","Patient profile, trend chart & calibration function","Data storage, upload & review via Bluetooth / USB","Rechargeable lithium battery, 2.8\" LCD"],"specs":{"Volume range":"0–10 L","Volume accuracy":"±3% or ±0.05 L","Flow range":"0–16 L/s","Weight":"190 g"},"certs":["FDA","CE"]},{"id":"vascular-doppler","cat":"cardiology","name":"Vascular Doppler","subtitle":"Peripheral arterial & venous blood-flow assessment","image":null,"models":["Bistos BT-200V","VCOMIN-VD-320"],"tags":["4/5/8 MHz","Waveform","Portable"],"features":["High-sensitivity Doppler probe, ergonomic & light","Real-time waveform, data & working parameters","For andrology, urology, microsurgery & plastic surgery","AC & DC battery operation, freeze-display on LCD","USB data transfer, loudspeaker & earphone output"],"specs":{"Ultrasound":"4 / 5 / 8 MHz","HR range":"50–240 bpm","Accuracy":"±2%","Battery life":"≈360 min","Interface":"Sound card"},"certs":["FDA","CE"]},{"id":"bipap","cat":"respiratory","name":"BiPAP Ventilator","subtitle":"Bilevel therapy for respiratory support","image":"bipap_resmart.webp","featured":true,"models":["BMC RESmart BiPAP Y-30T","Yuwell Auto BiPAP YH-830","Ventmed Bipap Ds8 St30","Philips BiPAP DreamStation"],"tags":["S/T","Auto","Humidifier"],"features":["Target tidal volume with automatic pressure support","Real-time monitoring of pressure, flow, Vte, RR, MV & leak","CPAP, S, S/T, T operating modes","3.5\" colour LCD, 5-step humidifier adjustment","Advanced leak compensation & synchrony"],"specs":{"Modes":"CPAP, S, S/T, T, Auto","Pressure":"4–30 cmH2O","Display":"3.5\" colour LCD","Humidifier":"Integrated, 5-step","Weight":"1.5–2.5 kg"},"certs":["FDA","CE"]},{"id":"cpap","cat":"respiratory","name":"Auto CPAP","subtitle":"Continuous positive airway pressure for sleep apnea","image":null,"models":["BMC Auto CPAP G2","BMC Auto CPAP G2S A20","BMC Auto CPAP G3 A20","Yuwell Auto CPAP YH550","BMC M1 Mini Auto CPAP"],"tags":["Auto","Integrated humidifier","Quiet"],"features":["2.4\" colour screen, 3-button simple operation","Integrated humidifier with large heating plate","Noise as low as 28 dB with optimized reduction design","Automatic leak & altitude compensation","SD-card recording of therapy & fault data"],"specs":{"Mode":"Auto CAP / CAP","Pressure":"4–20 hPa","Humidifier":"Integrated, up to 360 ml","Noise":"<28 dB","Protection":"IP22"},"certs":["FDA","CE"]},{"id":"hfnc","cat":"respiratory","name":"High-Flow Humidifier","subtitle":"Heated humidified high-flow oxygen therapy","image":null,"models":["BMC H-80 Series (H80AS / H80A / H80M)"],"tags":["Up to 80 L/min","Auto O2","9-stage humidity"],"features":["Up to 80 L/min air-oxygen mixed gas delivery","Automatic target oxygen concentration control (21–100%)","Disinfection-free design with backflow-prevention valve","9-stage humidification, 7-level humidity compensation","Hot-standby & real-time monitoring of O2, flow & temp"],"specs":{"Flow rate":"2–80 L/min","O2 range":"21–100%","Screen":"3.5\"","Humidity":"9-stage","Temp range":"29–37 °C"},"certs":["FDA","CE"]},{"id":"oxygen","cat":"respiratory","name":"Oxygen Concentrator","subtitle":"PSA oxygen delivery for home & clinic","image":"oxygen_oxy5.jpg","featured":true,"models":["OXY-5 (5 L)","JAY-5 (5 L)","JAY-5W (5 L)","JAY-10W (10 L dual-flow)"],"tags":["PSA","93% purity","Low noise"],"features":["Pressure Swing Absorption (PSA) technology","93% ±3% oxygen purity with adjustable flow","Large LCD display with purity & fault alarms","Continuous oxygen delivery with maintenance reminder","Four-wheel mobility & easy-change washable filters"],"specs":{"Flow rate":"1–5 L/min (10 L dual-flow)","Purity":"93% ±3%","Outlet pressure":"6–10 PSI","Sound":"≤46–50 dB","Power":"AC 230 V, 50 Hz"},"certs":["FDA","CE"]},{"id":"nebulizer","cat":"respiratory","name":"Ultrasonic Nebulizer","subtitle":"Fine-mist medication delivery","image":"nebulizer_402ai.jpg","models":["Yuwell 402AI"],"tags":["Ultrasonic","350 ml","Hospital/Home"],"features":["1.7 MHz ultrasonic nebulization, ≥3 mL/min rate","350 ml reservoir with large & small cup options","High efficiency, low maintenance & compact design","Suitable for hospital, clinical & home use","Quiet, durable & easy to clean"],"specs":{"Frequency":"1.7 MHz ±10%","Capacity":"150 / 350 ml","Rate":"≥3 mL/min","Power":"≤50 W","Voltage":"AC 220 V ±10%"},"certs":["FDA","CE"]},{"id":"suction","cat":"respiratory","name":"Suction Machine","subtitle":"Electric & pedal surgical suction apparatus","image":null,"models":["Yuwell 7A-23B","Yuwell 7A-23D","Yuwell 7E-A/B","Yuwell 7B Pedal Suction"],"tags":["Oil-free","High vacuum","Twin-jar"],"features":["Oil-free piston pump — no daily oiling, clean & safe","High negative pressure with large flow","Twin 2.5 L glass jars with self-locking caps","Anti-backflow design keeps liquid from re-entering","Pedal model for power-free operation in the field"],"specs":{"Negative pressure":"≥0.09 MPa","Pumping rate":"20–40 L/min","Noise":"≤65 dB","Reservoir":"1000–2500 mL","Power":"AC 220 V"},"certs":["FDA","CE"]},{"id":"sleep-screen","cat":"respiratory","name":"Sleep Screener & Air-O2 Blender","subtitle":"Home sleep testing & oxygen blending","image":null,"models":["BMC PolyWatch YH-600 B Pro","Air Oxygen Blender"],"tags":["Sleep study","CPAP flow","Blender"],"features":["Portable sleep-screening with SpO2 & flow monitoring","CPAP-pressure recording for therapy evaluation","Precision air-oxygen blending for respiratory support","Compact, bedside-friendly design","Data download for clinical review"],"specs":{"Use":"Home sleep test","Parameters":"SpO2, flow, pressure","Type":"Screener + blender"},"certs":["FDA","CE"]},{"id":"syringe-pump","cat":"infusion","name":"Syringe Infusion Pump","subtitle":"Precision micro-infusion for critical care","image":"syringe_byz810.webp","featured":true,"models":["BYZ-810","CMS-SP950"],"tags":["5–60 ml","Voice alarm","Stackable"],"features":["Rate mode & time-volume mode with HD LCD","Compatible with 5/10/20/30/50/60 ml syringes of any brand","Human-voice alarm system for malfunctions","Three-level occlusion (high / medium / low) + KVO","Freely stackable for multi-solution therapy"],"specs":{"Syringe":"5–60 ml","Rate":"0.1–1500 ml/h","Accuracy":"±3%","KVO":"0.1–5 ml/h","Battery":"Li, 4 h backup","Weight":"2.2 kg"},"certs":["FDA","CE"]},{"id":"infusion-pump","cat":"infusion","name":"Volumetric Infusion Pump","subtitle":"Accurate fluid delivery for any IV set","image":"infusion_bys820.jpg","models":["BYS-820","CMS-SP750"],"tags":["1–1200 ml/h","Air-bubble detect","KVO"],"features":["HD LCD, compatible with any brand of infusion set","Ultrasonic air-bubble detection & occlusion alarms","Three-level occlusion with human-voice alarm","Anti-Bolus System prevents high-dose injection","AC/DC with Li battery & records last infusion settings"],"specs":{"Rate":"1–1200 ml/h","Accuracy":"±5%","Occlusion":"3 levels","KVO":"1–5 ml/h","Protection":"IPX1–IPX4","Weight":"1.8 kg"},"certs":["FDA","CE"]},{"id":"fluid-warmer","cat":"infusion","name":"IV / Blood Fluid Warmer","subtitle":"In-line warming for IV fluids & blood","image":null,"models":["VD-FW101"],"tags":["35–42 °C","Portable","5 alarms"],"features":["Accurate temperature control for IV fluids & blood","35–42 °C adjustable range, LED display","Three heating-groove lengths (25/31/52 cm)","Over-temperature protection with five alarms","Mounts on IV stand with bracket, no training needed"],"specs":{"Temp setting":"35–42 °C","Accuracy":"±1 °C","Warm-up":"≤2 min","Overheat cut-off":"46 °C","Power":"AC 100–240 V","Weight":"0.2–0.4 kg"},"certs":["FDA","CE"]},{"id":"dvt-pump","cat":"infusion","name":"DVT Compression Pump","subtitle":"Intermittent compression for thrombosis prevention","image":null,"models":["Devon Cirona 6200","KOLENO900"],"tags":["DVT prophylaxis","Calf/Thigh","Portable"],"features":["Intermittent pneumatic compression to prevent blood clots","Customizable for one or both legs, calf & thigh garments","Smart cable management reduces wire & hose clutter","Visual alarms for easy fault finding","Affordable for clinics, nursing homes & homecare"],"specs":{"Pressure":"40 mmHg","Inflation cycle":"12 s","Rest period":"48 s","Weight":"5.1 lbs","Battery":"Li 10.8 V, 4400 mAh"},"certs":["FDA","CE"]},{"id":"defib","cat":"emergency","name":"Biphasic Defibrillator","subtitle":"Manual & AED defibrillators with monitor","image":"defib_vddf.jpg","featured":true,"models":["VD-DF201","VD-DF301","VD-DF401","BPL DF 2617 AED R","DF-KIO-MED-270j","BPL DF-2509R"],"tags":["2–360 J","Manual + AED","Pacer-ready"],"features":["7\" colour TFT with ECG display & printer/recorder","Biphasic truncated exponential, 2–360 J in 15 steps","Manual, AED & synchronized cardioversion modes","Optional SpO2, NIBP, pacemaker & EtCO2","24-hour graphical/tabular trend of ECG, SpO2, NIBP, EtCO2"],"specs":{"Energy":"2–360 J","Waveform":"Biphasic truncated exp.","Charge time":"<7 s","Display":"7\" colour TFT","Battery":"11.1 V Li, 3 h monitor","Weight":"6.5 kg"},"certs":["FDA","CE"]},{"id":"aed","cat":"emergency","name":"Automated External Defibrillator (AED)","subtitle":"Two-button lifesaving defibrillation","image":"aed_mb7000.webp","featured":true,"models":["M&B-AED7000"],"tags":["Biphasic","Voice prompts","Self-test"],"features":["Three-step, two-button operation with 20 audible prompts","Extensive voice & visual prompts for the operator","Weekly self-test to ensure readiness","Continuous event recording for reporting","Lock-out protection prevents inadvertent shock"],"specs":{"Energy sequence":"150 / 150 / 200 J","Analysis time":"9 s","Charge time":"8 s (150 J)","Battery":"12 V DC 3.0 Ah","Shelf life":"10 years"},"certs":["FDA","CE"]},{"id":"laryngoscope","cat":"emergency","name":"Video Laryngoscope","subtitle":"HD-guided intubation with recording","image":null,"models":["VD-VL100"],"tags":["3\" LCD","Rotatable","Recording"],"features":["3\" LCD rotatable 120° for flexible viewing","High-quality NTSC/PAL video with clear imaging","Loop & seamless video recording for real-time switching","Low-voltage alarm prevents unexpected shutdown","3 standard blades + 2 optional blades included"],"specs":{"Screen":"3\" LCD, 120° rotatable","Battery":"Li 3.7 V","Video":"NTSC / PAL","Blades":"3 standard + 2 optional"},"certs":["FDA","CE"]},{"id":"esu","cat":"surgical","name":"Electrosurgical Unit (Cautery)","subtitle":"Microprocessor monopolar & bipolar generators","image":"esu_shalya.png","featured":true,"models":["VDBM-CM300","VDBM-CM400","VD-CM250","VD-CM400 PLUS","VD-Sparsh 400","VD-Monoseal Prime","VD-Excel Sealer","VD-Crown","VD-URO BITUR","ANALOG VD-SSE-300","ANALOG VD-SSE-TUR"],"tags":["Monopolar","Bipolar","Vessel sealing"],"features":["Microprocessor-based electrosurgical generator","Monopolar (Cut & Coag) + Bipolar modes integrated","Feedback-controlled response for high precision & safety","Spray coagulation for excellent hemostasis","For micro-surgery, laparoscopy & neurosurgery"],"specs":{"Cut power":"up to 400 W","Coag power":"120–150 W","Bipolar":"80–100 W","Frequency":"480 kHz","Display":"7-segment LED / digital","Weight":"4 kg"},"certs":["FDA","CE"]},{"id":"ot-table","cat":"surgical","name":"Operating Table (OT Table)","subtitle":"Multi-position surgical operating table","image":"ot_table.jpg","models":["OT Table"],"tags":["Electro-hydraulic","Radiolucent","Multi-position"],"features":["Multiple articulated sections for all surgical positions","Electro-hydraulic height, tilt & trend adjustment","Radiolucent top for C-arm imaging","Detachable head & leg plates with accessory rails","Stable base with locking castors"],"specs":{"Type":"Electro-hydraulic","Movements":"Height, tilt, trend, flex","Top":"Radiolucent, sectional"},"certs":["FDA","CE"]},{"id":"ot-light","cat":"surgical","name":"OT & Spot Light","subtitle":"LED surgical & examination lighting","image":"otlight_inspital.png","featured":true,"models":["Ceiling / Mobile OT Light","Mobile Spot Light"],"tags":["LED","Shadowless","Mobile"],"features":["High-intensity shadowless LED surgical illumination","Mobile floor-stand & ceiling-mount options","Flexible gooseneck spot light for examination","Cool, true-colour light for accurate tissue rendering","Smooth-rolling 5-castor base"],"specs":{"Source":"LED","Mount":"Mobile / ceiling","Use":"OT & examination"},"certs":["FDA","CE"]},{"id":"endo-camera","cat":"surgical","name":"HD Endoscopy Camera & Light Source","subtitle":"Full-HD imaging chain for endoscopy","image":null,"models":["VD-Full HD Camera","VD-Light Source"],"tags":["Full HD","LED source","Endoscopy"],"features":["Full-HD endoscopy camera with crisp imaging","High-output LED cold light source","Compatible with rigid & flexible scopes","Front-panel controls with white-balance","Clear visualization for MIS procedures"],"specs":{"Camera":"Full HD","Light":"LED cold source","Use":"Laparoscopy / endoscopy"},"certs":["FDA","CE"]},{"id":"tourniquet","cat":"surgical","name":"Digital Tourniquet","subtitle":"Automatic pneumatic limb tourniquet","image":null,"models":["VD-DT01 (single)","VD-DT02 (dual channel)"],"tags":["50–400 mmHg","Dual channel","Autoclavable cuffs"],"features":["Fully automatic microcontroller-based smart control","Single or dual independent channels (DT02)","Auto pressure calibration & battery-level indication","Alarms for pressure leak, elapsed time & low battery","Autoclavable silicone cuffs in multiple sizes"],"specs":{"Pressure":"50–400 mmHg","Timer":"1 min–5 h","Accuracy":"±3 mmHg","Battery":"7 h backup","Display":"16×2 backlit LCD","Weight":"1.3–1.85 kg"},"certs":["FDA","CE"]},{"id":"fetal-monitor","cat":"maternal","name":"Fetal Monitor (CTG)","subtitle":"Antepartum FHR, UC & FM monitoring","image":"fetal_cms800g.jpg","featured":true,"models":["Contec CMS-800G","Bistos BT-350"],"tags":["FHR","TOCO","Twins"],"features":["Colour LCD, 60° convertible screen with clear curves","FHR normal-range marking (120–160 bpm) & abnormal alarm","Real-time 24-hour monitoring with 12-hour playback","Optional twins monitoring & high-resolution printer","Central Monitoring System connectivity"],"specs":{"FHR range":"50–240 bpm","Accuracy":"±2 bpm","TOCO":"0–100%","Probe":"1.0 MHz, 9-crystal","Print":"112 mm thermal","Weight":"≈3 kg"},"certs":["FDA","CE"]},{"id":"fetal-doppler","cat":"maternal","name":"Fetal Doppler","subtitle":"Pocket & tabletop FHR detection","image":null,"models":["VCOMIN-FD-530D","VCOMIN-FD-200C","VCOMIN-FD-300D","VCOMIN-FD-300C","BPL-FD-01","BPL-FD-9714"],"tags":["2–2.5 MHz","Colour LCD","Rechargeable"],"features":["High-fidelity, crystal-clear fetal heart sound","High-sensitivity waterproof Doppler probe","Colour / touch LCD with FHR display","USB data transfer & FHR curve storage/playback","Rechargeable battery with earphone & speaker"],"specs":{"Ultrasound":"2–2.5 MHz","FHR range":"50–240 bpm","Resolution":"1 bpm","Accuracy":"±2 bpm","Power":"Rechargeable / alkaline"},"certs":["FDA","CE"]},{"id":"warmer","cat":"maternal","name":"Infant Radiant Warmer","subtitle":"Servo-controlled neonatal warming","image":"warmer_ambw01.jpg","featured":true,"models":["AM-BW01 (Skin probe)","VD-BW02 (Skin + air)","VD-ST"],"tags":["Servo control","Apgar timer","Phototherapy-ready"],"features":["Advanced servo & air control modes with one-touch use","Focussed reflector heater for even heat distribution","Skin temperature on 1\" bright red LED display","10-step heater output, programmable power & time","Apgar timer / attend-baby alarm"],"specs":{"Modes":"Skin / Air / Manual","Temp range":"25–39 °C","Heater":"600–800 W","Power":"230 V AC","Trolley":"Fixed / movable"},"certs":["FDA","CE"]},{"id":"phototherapy","cat":"maternal","name":"LED Phototherapy Unit","subtitle":"High-intensity neonatal jaundice therapy","image":null,"models":["VD-SPT"],"tags":["LED","Overhead","Mobile"],"features":["Power LED phototherapy for neonatal hyperbilirubinemia","High-intensity blue light with uniform irradiance","Height-adjustable overhead unit on mobile stand","Long-life LEDs with low heat generation","Tiered cradle design for infant comfort"],"specs":{"Source":"Power LED (blue)","Mount":"Mobile overhead","Use":"Neonatal jaundice"},"certs":["FDA","CE"]},{"id":"jaundice","cat":"maternal","name":"Transcutaneous Jaundice Detector","subtitle":"Non-invasive neonatal bilirubin screening","image":null,"models":["VD-JD15","VD-JD"],"tags":["Non-invasive","<12 s","Memory 20"],"features":["Non-invasive transcutaneous bilirubin measurement","Results in <12 seconds — no blood sampling","Fiber-optics & spectrum-splitter optical design","LCD display, self-calibration & 20-record memory","Low energy use with long service life"],"specs":{"Range":"0.0–30.0 mg/dL","Prep time":"<12 s","Reexam rate":"<10%","Power":"2× AA","Weight":"215 g"},"certs":["FDA","CE"]},{"id":"thermometer","cat":"poc","name":"Non-Contact Infrared Thermometer","subtitle":"Touch-free forehead temperature screening","image":"thermo_yt1c.jpg","featured":true,"models":["Yuwell-YT1C"],"tags":["Non-contact","°C/°F","Fever alert"],"features":["Infrared reading with no physical contact","Beep, vibration & yellow alert for high temperature","Safe for newborns, children & adults","LCD display, switchable °C / °F","Auto shut-off to conserve battery"],"specs":{"Range":"32.0–42.9 °C","Accuracy":"±0.2 °C","Distance":"0–5 cm","Auto-off":"30 s","Power":"2× AAA","Certification":"ISO13485 / CE"},"certs":["CE"]},{"id":"vein-finder","cat":"poc","name":"Infrared Vein Finder","subtitle":"Real-time 3D vein visualization","image":"vein_ivf05.jpg","featured":true,"models":["VD-IVF05"],"tags":["3D display","HD imaging","Mobile cart"],"features":["Helps clinicians find veins in real time","Vein depth shown via 3D full-colour display","HD microvascular imaging on an FPGA platform","3 imaging modes for different skin colours","360° rotating wheels & 4-hour battery operation"],"specs":{"Projection distance":"29–31 cm","Wavelength":"750–980 nm","Illuminance":"300–1000 lux","Power":"Rechargeable Li-ion","Use":"Palms, arms, feet, forehead"},"certs":["FDA","CE"]}]};
const CATALOG_BRANDS_RAW = [{"id":"schiller","name":"Schiller"},{"id":"drager","name":"Dräger"},{"id":"getinge","name":"Getinge"},{"id":"bpl","name":"BPL"},{"id":"philips","name":"Philips"},{"id":"stryker","name":"Stryker"},{"id":"ge-healthcare","name":"GE Healthcare"},{"id":"medtronic","name":"Medtronic"},{"id":"contec","name":"Contec"},{"id":"erba","name":"Erba Diagnostics"},{"id":"leica","name":"Leica"},{"id":"molbio","name":"Molbio"},{"id":"olympus","name":"Olympus"},{"id":"appaswamy","name":"Appaswamy"},{"id":"morbos","name":"Morbos"},{"id":"marken","name":"MarkEn"},{"id":"mindray","name":"Mindray"},{"id":"fujifilm","name":"Fujifilm"},{"id":"allengers","name":"Allengers"},{"id":"hamilton","name":"Hamilton Medical"},{"id":"prognosys","name":"Prognosys"},{"id":"fresenius","name":"Fresenius"},{"id":"yuwell","name":"Yuwell"},{"id":"bmc","name":"BMC"},{"id":"bionet","name":"Bionet"},{"id":"bistos","name":"Bistos"},{"id":"vcomin","name":"VCOMIN"},{"id":"comen","name":"COMEN"},{"id":"edan","name":"EDAN"},{"id":"hwatime","name":"Hwatime"},{"id":"yonker","name":"Yonker"},{"id":"ventmed","name":"Ventmed"},{"id":"devon","name":"Devon"}];
const MODEL_BRAND = {"CMS6000":"contec","Contec CMS7000":"contec","Contec CMS8000":"contec","Contec CMS9000":"contec","CMS-70A":"contec","CMS5100":"contec","CMS-60C":"contec","CMS60D1":"contec","CMS50D Pro":"contec","CMS50D":"contec","CMS-ABPM50":"contec","Contec CA10S (Sidestream)":"contec","Contec CA10M (Mainstream)":"contec","CMS100G":"contec","CMS300G":"contec","CMS300GA":"contec","CMS600G":"contec","CMS1200G":"contec","CMS-TLC6000 (48 h)":"contec","CMS-TLC5000 (24 h)":"contec","CMS-SP80B":"contec","CMS-SP10":"contec","CMS-SP950":"contec","CMS-SP750":"contec","Contec CMS-800G":"contec","Mindray ePM12":"mindray","Mindray PM60":"mindray","BPL Ultima-Prime-D":"bpl","BPL Smart-Oxy":"bpl","Genx-3":"bpl","CARDIART-6208-View":"bpl","Cardiart-9108":"bpl","CARDIART-9108-D":"bpl","BPL DF 2617 AED R":"bpl","BPL DF-2509R":"bpl","BPL-FD-01":"bpl","BPL-FD-9714":"bpl","Philips Goldway GS20":"philips","Philips BiPAP DreamStation":"philips","Schiller Truscope-III":"schiller","Nellcor PM10N":"medtronic","Covidien Nellcor PM-100":"medtronic","Bionet Oxy9wave":"bionet","CardioCare2000":"bionet","Cardio7":"bionet","Bistos BT-200V":"bistos","Bistos BT-350":"bistos","VCOMIN-VD-320":"vcomin","VCOMIN-FD-530D":"vcomin","VCOMIN-FD-200C":"vcomin","VCOMIN-FD-300D":"vcomin","VCOMIN-FD-300C":"vcomin","BMC RESmart BiPAP Y-30T":"bmc","BMC Auto CPAP G2":"bmc","BMC Auto CPAP G2S A20":"bmc","BMC Auto CPAP G3 A20":"bmc","BMC M1 Mini Auto CPAP":"bmc","BMC H-80 Series (H80AS / H80A / H80M)":"bmc","BMC PolyWatch YH-600 B Pro":"bmc","Yuwell Auto BiPAP YH-830":"yuwell","Yuwell Auto CPAP YH550":"yuwell","Yuwell 402AI":"yuwell","Yuwell 7A-23B":"yuwell","Yuwell 7A-23D":"yuwell","Yuwell 7E-A/B":"yuwell","Yuwell 7B Pedal Suction":"yuwell","Yuwell-YT1C":"yuwell","COMEN STAR8000E":"comen","EDAN-X12":"edan","Hwatime XM-750":"hwatime","Yonker YK-8000C":"yonker","Ventmed Bipap Ds8 St30":"ventmed","Devon Cirona 6200":"devon"};

/* ==========================================================================
   Mediwa Rise Health Private Limited — Application Logic
   ========================================================================== */

const COMPANY = {
  name: 'Mediwa Rise Health Private Limited',
  shortName: 'Mediwa Rise Health',
  mark: 'MRH',
  gstin: '36AAUCM5560A1ZC',
  phonePrimary: '+91 90634 85597',
  phoneSecondary: '+91 74169 18141',
  whatsappDigits: '919063485597',
  email: 'medrisehealthpvtl@gmail.com',
  address: 'H.No. 5-4-563, Plot No. 25, Road No.1, Andhrakesari Nagar, Vanasthalipuram, Hyderabad, Rangareddy, Telangana - 500070'
};

const AUTHORISED_BRANDS = [
  { id: 'richard-wolf', name: 'Richard Wolf', logo: 'richard-wolf.png', authorized: true },
  { id: 'dornier-medtech', name: 'Dornier MedTech', logo: 'dornier-medtech.png', authorized: true },
  { id: 'ems', name: 'EMS', logo: 'ems.png', authorized: true },
  { id: 'well-lead', name: 'Well Lead', logo: 'well-lead.png', authorized: true },
  { id: 'microport', name: 'MicroPort', logo: 'microport.png', authorized: true },
  { id: 'seegen', name: 'Seegen', logo: 'seegen.png', authorized: true }
];

// Combine 6 authorised brands (with logos) + catalogue brands (text-only, no unauthorized logos)
const BRANDS = [
  ...AUTHORISED_BRANDS,
  ...CATALOG_BRANDS_RAW.map(b => ({ id: b.id, name: b.name, authorized: false }))
];

const IC = {
  monitor: '<path d="M3 4h18v12H3z"/><path d="M8 20h8M12 16v4"/><path d="M6 10l2.5-3 2 4 2.5-5 2 4H18"/>',
  heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.5-7 10-7 10z"/><path d="M5 12h3l1.5-3 2 5 1.5-2h3"/>',
  lung: '<path d="M12 4v8"/><path d="M12 8c0 5-3 4-3 8 0 2-1 3-3 3s-3-2-3-4c0-5 3-7 5-8 2-1 4-1 4 1z"/><path d="M12 8c0 5 3 4 3 8 0 2 1 3 3 3s3-2 3-4c0-5-3-7-5-8-2-1-4-1-4 1z"/>',
  drop: '<path d="M12 3c3 4 6 7 6 11a6 6 0 01-12 0c0-4 3-7 6-11z"/><path d="M9 14a3 3 0 003 3"/>',
  bolt: '<path d="M13 2L4 14h6l-1 8 9-12h-6z"/>',
  scalpel: '<path d="M20 4L9 15l-3 .8.8-3L18 2z"/><path d="M6 15l-3 6 6-3"/>',
  baby: '<circle cx="12" cy="8" r="4"/><path d="M8 7h.01M16 7h.01M10 10a3 3 0 004 0"/><path d="M5 21c1-4 4-6 7-6s6 2 7 6"/>',
  pulse: '<path d="M3 12h4l2-6 4 12 2-6h6"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14l-2 7 5.5-3 5.5 3-2-7"/>',
  users: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5"/><path d="M16 5a3 3 0 010 6M22 20c0-2.5-2-4-4-4.5"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  chat: '<path d="M21 12a8 8 0 01-11.6 7L3 21l1.9-6.3A8 8 0 1121 12z"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  whatsapp: '<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>'
};

function esc(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function iconSVG(name, cls = '') {
  const isWa = name === 'whatsapp';
  const classes = ['svgi', isWa ? 'wa-ico' : '', cls].filter(Boolean).join(' ');
  return `<svg class="${esc(classes)}" viewBox="0 0 24 24" aria-hidden="true">${IC[name] || IC.monitor}</svg>`;
}

function waUrl(message) {
  return `https://wa.me/${COMPANY.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

/* ============ DATA HELPERS ============ */
function catMeta(id) {
  return DATA.categories.find(c => c.id === id) || null;
}

function brandMeta(id) {
  return BRANDS.find(b => b.id === id) || null;
}

function modelBrandId(model) {
  return MODEL_BRAND[model] || null;
}

function modelBrandLabel(model) {
  const bid = modelBrandId(model);
  if (!bid) return 'Other brands';
  const b = brandMeta(bid);
  return b ? b.name : 'Other brands';
}

function productBrandNames(product) {
  const names = [];
  let hasOther = false;
  (product.models || []).forEach(m => {
    const bid = modelBrandId(m);
    if (!bid) {
      hasOther = true;
      return;
    }
    const b = brandMeta(bid);
    if (b && !names.includes(b.name)) names.push(b.name);
  });
  if (product.brand && !names.includes(product.brand)) {
    names.unshift(product.brand);
  }
  if (hasOther && !names.length) names.push('Multiple OEM / Other brands');
  else if (hasOther) names.push('Other brands');
  return names;
}

function productHasBrand(product, brandId) {
  if (!brandId || brandId === 'all') return true;
  if (brandId === 'other') return (product.models || []).some(m => !modelBrandId(m));
  return (product.models || []).some(m => modelBrandId(m) === brandId);
}

function brandProductCount(brandId) {
  return DATA.products.filter(p => productHasBrand(p, brandId)).length;
}

/* ============ PERSISTENT ENQUIRY STATE ============ */
const STORAGE_ITEMS_KEY = 'mrh_enquiry_items_v1';
const STORAGE_META_KEY = 'mrh_enquiry_meta_v1';

let enquiryItems = loadEnquiryItems();
let enquiryMeta = loadEnquiryMeta();

function makeUid() {
  return 'enq_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
}

function loadEnquiryItems() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_ITEMS_KEY) || '[]');
    if (!Array.isArray(parsed)) return [];
    const merged = [];
    parsed.forEach(entry => {
      if (!entry || !entry.id) return;
      const product = DATA.products.find(p => p.id === entry.id);
      if (!product) return;
      const validModel = product.models.includes(entry.model) ? entry.model : product.models[0];
      const qty = Math.max(1, parseInt(entry.qty, 10) || 1);
      const existing = merged.find(item => item.id === product.id && item.model === validModel);
      if (existing) {
        existing.qty += qty;
      } else {
        merged.push({ uid: entry.uid || makeUid(), id: product.id, model: validModel, qty });
      }
    });
    return merged;
  } catch (e) {
    return [];
  }
}

function saveEnquiryItems() {
  try {
    localStorage.setItem(STORAGE_ITEMS_KEY, JSON.stringify(enquiryItems));
  } catch (e) {}
}

function loadEnquiryMeta() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_META_KEY) || '{}');
    return {
      name: typeof parsed.name === 'string' ? parsed.name : '',
      org: typeof parsed.org === 'string' ? parsed.org : '',
      phone: typeof parsed.phone === 'string' ? parsed.phone : '',
      notes: typeof parsed.notes === 'string' ? parsed.notes : ''
    };
  } catch (e) {
    return { name: '', org: '', phone: '', notes: '' };
  }
}

function saveEnquiryMeta() {
  try {
    localStorage.setItem(STORAGE_META_KEY, JSON.stringify(enquiryMeta));
  } catch (e) {}
}

function addToEnquiry(productId, modelName, quantity = 1) {
  const product = DATA.products.find(p => p.id === productId);
  if (!product) return;
  const model = product.models.includes(modelName) ? modelName : product.models[0];
  const qty = Math.max(1, parseInt(quantity, 10) || 1);
  const existing = enquiryItems.find(item => item.id === product.id && item.model === model);
  if (existing) {
    existing.qty += qty;
  } else {
    enquiryItems.push({ uid: makeUid(), id: product.id, model, qty });
  }
  saveEnquiryItems();
  updateEnquiryBadges();
  renderEnquiryItems();
  showToast(`Added "${product.name} (${model})" to enquiry list.`);
}

function updateEnquiryItemQty(uid, delta) {
  const item = enquiryItems.find(i => i.uid === uid);
  if (!item) return;
  const nextQty = item.qty + delta;
  if (nextQty <= 0) {
    enquiryItems = enquiryItems.filter(i => i.uid !== uid);
  } else {
    item.qty = nextQty;
  }
  saveEnquiryItems();
  updateEnquiryBadges();
  renderEnquiryItems();
}

function changeEnquiryItemModel(uid, newModel) {
  const idx = enquiryItems.findIndex(i => i.uid === uid);
  if (idx === -1) return;
  const target = enquiryItems[idx];
  const product = DATA.products.find(p => p.id === target.id);
  if (!product || !product.models.includes(newModel)) return;
  if (target.model === newModel) return;

  // Merge duplicate {id, model} lines seamlessly
  const duplicate = enquiryItems.find(i => i.uid !== uid && i.id === target.id && i.model === newModel);
  if (duplicate) {
    duplicate.qty += target.qty;
    enquiryItems.splice(idx, 1);
  } else {
    target.model = newModel;
  }
  saveEnquiryItems();
  updateEnquiryBadges();
  renderEnquiryItems();
}

function removeEnquiryItem(uid) {
  enquiryItems = enquiryItems.filter(i => i.uid !== uid);
  saveEnquiryItems();
  updateEnquiryBadges();
  renderEnquiryItems();
}

function clearEnquiryItems() {
  enquiryItems = [];
  saveEnquiryItems();
  updateEnquiryBadges();
  renderEnquiryItems();
}

function updateEnquiryBadges() {
  const total = enquiryItems.reduce((sum, item) => sum + item.qty, 0);
  const desktopBadge = document.getElementById('enquiryCountBadge');
  const mobBadge = document.getElementById('mobEnquiryBadge');
  if (desktopBadge) desktopBadge.textContent = String(total);
  if (mobBadge) {
    mobBadge.textContent = String(total);
    mobBadge.hidden = total === 0;
  }
}

/* ============ UI STATE & ROUTER ============ */
const state = {
  view: 'home',
  catFilter: 'all',
  brandFilter: 'all',
  searchQuery: '',
  sortBy: 'featured',
  productId: null,
  oemExpanded: false,
  heroIndex: 0,
  heroTimer: null,
  heroHoverPaused: false,
  heroFocusPaused: false
};

let lastFocusBeforeDrawer = null;
let openMegaId = null;

function setSEO(title, desc) {
  document.title = title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', desc);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', title);
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', desc);
}

function updateRouteSEO() {
  if (state.view === 'home') {
    setSEO(
      `${COMPANY.name} — Medical Equipment Distributor | Hyderabad`,
      `Authorised distributor of certified patient monitors, cardiology, respiratory, infusion, resuscitation, surgical OT and neonatal medical equipment in Hyderabad. GSTIN: ${COMPANY.gstin}.`
    );
  } else if (state.view === 'products') {
    const c = state.catFilter !== 'all' ? catMeta(state.catFilter) : null;
    const b = state.brandFilter !== 'all'
      ? (state.brandFilter === 'other' ? { name: 'Other OEM Brands' } : brandMeta(state.brandFilter))
      : null;
    if (b && c) {
      setSEO(`${b.name} ${c.name} — ${COMPANY.shortName}`, `Explore ${b.name} ${c.name} medical equipment supplied by ${COMPANY.name}, Hyderabad.`);
    } else if (b) {
      setSEO(`${b.name} Medical Equipment — ${COMPANY.shortName}`, `View ${b.name} equipment catalogue and direct quotation availability from ${COMPANY.name}.`);
    } else if (c) {
      setSEO(`${c.name} Equipment Catalogue — ${COMPANY.shortName}`, `${c.blurb}. Authorised distribution across Telangana and India by ${COMPANY.name}.`);
    } else {
      setSEO(`Medical Equipment Catalogue (40 Products) — ${COMPANY.shortName}`, `Browse 40 medical devices across 8 clinical categories supplied by ${COMPANY.name}, Hyderabad.`);
    }
  } else if (state.view === 'brands') {
    setSEO(`Authorised Brand Partners & OEMs — ${COMPANY.shortName}`, `Authorised partner brands (Richard Wolf, Dornier MedTech, EMS, Well Lead, MicroPort, Seegen) and catalogue OEMs at ${COMPANY.name}.`);
  } else if (state.view === 'product' && state.productId) {
    const p = DATA.products.find(x => x.id === state.productId);
    if (p) {
      setSEO(`${p.name} — ${COMPANY.shortName}`, `${p.subtitle}. Models: ${p.models.slice(0, 4).join(', ')}. Request formal quote from ${COMPANY.name}.`);
    }
  } else if (state.view === 'about') {
    setSEO(`About Us (GSTIN ${COMPANY.gstin}) — ${COMPANY.name}`, `Corporate profile, registration details, 1-year installation warranty, and onsite technical demonstration from ${COMPANY.name}, Hyderabad.`);
  } else if (state.view === 'contact') {
    setSEO(`Contact & Request Quotation — ${COMPANY.name}`, `Contact ${COMPANY.name} in Vanasthalipuram, Hyderabad on ${COMPANY.phonePrimary} or WhatsApp for hospital equipment quotations.`);
  }
}

function parseHashRoute(rawHash) {
  const clean = (rawHash || '').replace(/^#/, '').trim();
  if (!clean || clean === 'home') return { view: 'home' };
  if (clean === 'products') return { view: 'products', catFilter: 'all', brandFilter: 'all' };
  if (clean.startsWith('products/')) {
    const catId = decodeURIComponent(clean.slice('products/'.length));
    if (catMeta(catId)) return { view: 'products', catFilter: catId, brandFilter: 'all' };
    return { view: 'products', catFilter: 'all', brandFilter: 'all' };
  }
  if (clean.startsWith('brand/')) {
    const bid = decodeURIComponent(clean.slice('brand/'.length));
    if (bid === 'other' || brandMeta(bid)) {
      return { view: 'products', catFilter: 'all', brandFilter: bid };
    }
    return { view: 'brands' };
  }
  if (clean === 'brands') return { view: 'brands' };
  if (clean.startsWith('product/')) {
    const pid = decodeURIComponent(clean.slice('product/'.length));
    const found = DATA.products.find(p => p.id === pid);
    if (found) return { view: 'product', productId: pid };
    return { view: 'products', catFilter: 'all', brandFilter: 'all' };
  }
  if (clean === 'about') return { view: 'about' };
  if (clean === 'contact') return { view: 'contact' };
  return { view: 'home' };
}

function applyRoute(route, scrollTop = true) {
  closeAllMegaMenus(false);
  state.view = route.view;
  if (route.view === 'products') {
    state.catFilter = route.catFilter || 'all';
    state.brandFilter = route.brandFilter || 'all';
    if (state.brandFilter !== 'all' && !brandMeta(state.brandFilter)?.authorized) {
      state.oemExpanded = true;
      syncOemBarVisibility();
    }
  }
  if (route.view === 'product') {
    state.productId = route.productId;
  }

  document.querySelectorAll('.view').forEach(section => {
    section.classList.toggle('is-active', section.id === `view-${state.view}`);
  });

  // Update desktop nav active link
  document.querySelectorAll('.primary-nav .nav-link[data-nav]').forEach(el => {
    const match = (el.dataset.nav === state.view) || (state.view === 'product' && el.dataset.nav === 'products');
    el.classList.toggle('is-active', match);
  });
  const prodTrigger = document.getElementById('btnMegaProducts');
  const brandTrigger = document.getElementById('btnMegaBrands');
  if (prodTrigger) {
    prodTrigger.classList.toggle('is-active', (state.view === 'products' && state.brandFilter === 'all') || state.view === 'product');
  }
  if (brandTrigger) {
    brandTrigger.classList.toggle('is-active', state.view === 'brands' || (state.view === 'products' && state.brandFilter !== 'all'));
  }

  // Update mobile bottom tab bar
  document.querySelectorAll('.mobile-tabbar [data-mob-tab]').forEach(tab => {
    const key = tab.dataset.mobTab;
    let active = false;
    if (key === 'home' && state.view === 'home') active = true;
    if (key === 'products' && ((state.view === 'products' && state.brandFilter === 'all') || state.view === 'product')) active = true;
    if (key === 'brands' && (state.view === 'brands' || (state.view === 'products' && state.brandFilter !== 'all'))) active = true;
    tab.classList.toggle('is-active', active);
  });

  if (state.view === 'products') {
    syncCatalogFilterButtons();
    renderCatalogView();
  } else if (state.view === 'product') {
    renderProductDetailPage(state.productId);
  }

  syncHeroRotationState();
  updateRouteSEO();

  if (scrollTop) {
    try {
      window.scrollTo({ top: 0, behavior: 'instant' });
    } catch (e) {
      window.scrollTo(0, 0);
    }
  }
  observeReveals();
}

function handleHashChange() {
  applyRoute(parseHashRoute(location.hash), true);
}

/* ============ MEGA MENUS ============ */
function buildMegaMenus() {
  const catGrid = document.getElementById('megaCatGrid');
  if (catGrid) {
    catGrid.innerHTML = DATA.categories.map(c => {
      const count = DATA.products.filter(p => p.cat === c.id).length;
      return `
        <a class="mega-cat-card" href="#products/${esc(c.id)}">
          <span class="mega-cat-ico">${iconSVG(c.icon)}</span>
          <span>
            <strong>${esc(c.name)}</strong>
            <span>${count} products</span>
          </span>
        </a>`;
    }).join('');
  }

  const brandGrid = document.getElementById('megaBrandGrid');
  if (brandGrid) {
    brandGrid.innerHTML = AUTHORISED_BRANDS.map(b => `
      <a class="mega-brand-tile" href="#brand/${esc(b.id)}">
        <img src="img/brands/${esc(b.logo)}" alt="${esc(b.name)}" loading="lazy">
        <span>${esc(b.name)}</span>
      </a>`).join('');
  }
}

function openMegaMenu(panelId, triggerId) {
  if (openMegaId === panelId) {
    closeAllMegaMenus(true);
    return;
  }
  closeAllMegaMenus(false);
  const panel = document.getElementById(panelId);
  const trigger = document.getElementById(triggerId);
  if (!panel || !trigger) return;
  panel.hidden = false;
  trigger.setAttribute('aria-expanded', 'true');
  openMegaId = panelId;
}

function closeAllMegaMenus(restoreFocus = false) {
  const pairs = [
    ['megaProducts', 'btnMegaProducts'],
    ['megaBrands', 'btnMegaBrands']
  ];
  let closedTrigger = null;
  pairs.forEach(([pid, tid]) => {
    const p = document.getElementById(pid);
    const t = document.getElementById(tid);
    if (p && !p.hidden) {
      p.hidden = true;
      if (t) {
        t.setAttribute('aria-expanded', 'false');
        closedTrigger = t;
      }
    }
  });
  openMegaId = null;
  if (restoreFocus && closedTrigger) closedTrigger.focus();
}

/* ============ HOME & SCROLL REVEAL CHOREOGRAPHY ============ */
let revealObserver = null;

function observeReveals() {
  const activeView = document.querySelector('.view.is-active');
  const scope = activeView || document;
  const targets = [...scope.querySelectorAll('[data-reveal], .cat-card, .product-card, .why-card, .oem-dir-card, .detail-panel, .about-card, .reg-card, .contact-info-card, .contact-form-card')];
  if (!targets.length) return;

  targets.forEach((el, idx) => {
    if (!el.hasAttribute('data-reveal')) el.setAttribute('data-reveal', 'up');
    el.style.setProperty('--reveal-delay', `${(idx % 6) * 55}ms`);
  });

  if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
    targets.forEach(el => el.classList.add('is-revealed'));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '60px 0px -20px 0px', threshold: 0.03 });
  }

  const vh = window.innerHeight || 800;
  targets.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < vh + 40) {
      el.classList.add('is-revealed');
    } else if (!el.classList.contains('is-revealed')) {
      revealObserver.observe(el);
    }
  });
}

function buildHome() {
  // Authorised Brand Partner Grids (Home, Brands Dir, About)
  const authCardsHTML = AUTHORISED_BRANDS.map((b, idx) => `
    <a class="auth-brand-card" style="--brand-idx:${idx}" href="#brand/${esc(b.id)}">
      <div class="auth-brand-logo-box">
        <img src="img/brands/${esc(b.logo)}" alt="${esc(b.name)}" loading="lazy">
      </div>
      <div class="auth-brand-meta">
        <strong>${esc(b.name)}</strong>
        <span>Authorised Partner →</span>
      </div>
    </a>`).join('');

  // Continuous Animated Brand Marquee Track
  const marqueeTrack = document.getElementById('brandMarqueeTrack');
  if (marqueeTrack) {
    const marqueeSet = (hidden) => AUTHORISED_BRANDS.map(b => `
      <a class="marquee-brand-pill" href="#brand/${esc(b.id)}"${hidden ? ' tabindex="-1" aria-hidden="true"' : ''}>
        <img src="img/brands/${esc(b.logo)}" alt="${hidden ? '' : esc(b.name)}" loading="lazy">
        <span>${esc(b.name)}</span>
      </a>`).join('') + `<span class="marquee-sep" aria-hidden="true">MRH · MEDIWA RISE HEALTH</span>`;
    marqueeTrack.innerHTML = marqueeSet(false) + marqueeSet(true);
  }

  ['homeAuthBrandsGrid', 'brandsDirAuthGrid', 'aboutAuthBrandsGrid'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = authCardsHTML;
  });

  // Home 8 Categories
  const catGrid = document.getElementById('homeCatGrid');
  if (catGrid) {
    catGrid.innerHTML = DATA.categories.map(c => {
      const count = DATA.products.filter(p => p.cat === c.id).length;
      return `
        <a class="cat-card" href="#products/${esc(c.id)}">
          <div>
            <div class="cat-card-top">
              <span class="cat-ico-box">${iconSVG(c.icon)}</span>
              <span class="cat-count-tag">${count} items</span>
            </div>
            <h3>${esc(c.name)}</h3>
            <p>${esc(c.blurb)}</p>
          </div>
          <span class="cat-card-foot">Browse division →</span>
        </a>`;
    }).join('');
  }

  // Featured Products (8 items)
  const featGrid = document.getElementById('homeFeaturedGrid');
  if (featGrid) {
    const featured = DATA.products.filter(p => p.featured).slice(0, 8);
    featGrid.innerHTML = featured.map(renderProductCardHTML).join('');
  }

  // Why Mediwa Rise Health
  const whyGrid = document.getElementById('homeWhyGrid');
  if (whyGrid) {
    const pillars = [
      ['shield', 'Authorised Global Partners', 'Direct representation for 6 global medical brands alongside verified OEM clinical portfolios.'],
      ['award', '1-Year Installation Warranty', 'Standard 12-month warranty coverage starting from your hospital installation date.'],
      ['users', 'Onsite Clinical Demonstration', 'Dedicated application training and installation commissioning for clinical & biomedical technicians.'],
      ['gear', 'Comprehensive 8-Division Catalog', '40 hospital equipment solutions spanning ICU monitoring, OT surgical, respiratory & neonatal units.'],
      ['globe', 'Institutional & Tender Supply', 'GST-compliant invoicing (36AAUCM5560A1ZC) serving government hospitals, trusts, and multi-specialty clinics.'],
      ['chat', 'Direct Quotation Turnaround', 'Build a multi-model enquiry list online and dispatch via WhatsApp or email in seconds.']
    ];
    whyGrid.innerHTML = pillars.map(([ico, title, desc]) => `
      <article class="why-card">
        <div class="why-ico">${iconSVG(ico)}</div>
        <h3>${esc(title)}</h3>
        <p>${esc(desc)}</p>
      </article>`).join('');
  }

  // Footer Categories
  const footerCats = document.getElementById('footerCategoryLinks');
  if (footerCats) {
    footerCats.innerHTML = DATA.categories.map(c =>
      `<li><a href="#products/${esc(c.id)}">${esc(c.name)}</a></li>`
    ).join('');
  }

  // Brands Directory OEM grid (text chips only — never unauthorized brand logos)
  const oemDirGrid = document.getElementById('brandsDirOemGrid');
  if (oemDirGrid) {
    const oemList = BRANDS.filter(b => !b.authorized && brandProductCount(b.id) > 0);
    oemDirGrid.innerHTML = oemList.map(b => {
      const cnt = brandProductCount(b.id);
      return `
        <a class="oem-dir-card" href="#brand/${esc(b.id)}">
          <strong>${esc(b.name)}</strong>
          <span>${cnt} product${cnt === 1 ? '' : 's'} →</span>
        </a>`;
    }).join('') + `
      <a class="oem-dir-card" href="#brand/other">
        <strong>Other OEM Brands</strong>
        <span>${brandProductCount('other')} products →</span>
      </a>`;
  }
}

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function syncHeroRotationState() {
  if (prefersReducedMotion()) {
    document.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('is-revealed'));
  }
}

/* ============ PRODUCT CARD HTML (XSS-SAFE & KEYBOARD-SAFE) ============ */
function renderProductCardHTML(p) {
  const cat = catMeta(p.cat);
  const brandNames = productBrandNames(p).slice(0, 3);
  const firstModel = p.models[0] || '';
  const media = p.image
    ? `<img src="img/${esc(p.image)}" alt="${esc(p.name)}" loading="lazy">`
    : `<div class="pc-placeholder">${iconSVG(cat ? cat.icon : 'monitor')}<span>${esc(cat ? cat.name : 'Clinical Device')}</span></div>`;

  return `
    <article class="product-card">
      <a class="pc-media-link" href="#product/${esc(p.id)}" tabindex="-1" aria-hidden="true">${media}</a>
      <div class="pc-body">
        <div class="pc-meta-row">
          <span class="pc-cat">${esc(cat ? cat.name : '')}</span>
          <span class="pc-certs">${esc((p.certs || []).join(' · '))}</span>
        </div>
        <a class="pc-title-link" href="#product/${esc(p.id)}">${esc(p.name)}</a>
        <p class="pc-sub">${esc(p.subtitle)}</p>
        <div class="pc-brands-line">
          ${brandNames.map(bn => `<span class="pc-brand-pill">${esc(bn)}</span>`).join('')}
        </div>
        <div class="pc-actions">
          <a class="btn btn-outline btn-sm" href="#product/${esc(p.id)}">View Specs</a>
          <button type="button" class="btn btn-primary btn-sm" data-add-enquiry="${esc(p.id)}" data-default-model="${esc(firstModel)}">+ Enquiry</button>
        </div>
      </div>
    </article>`;
}

/* ============ CATALOGUE FILTERS (BUTTONS PRESERVE KEYBOARD FOCUS) ============ */
function buildCatalogFilterButtons() {
  const catBar = document.getElementById('catFilterBar');
  if (catBar) {
    const allCount = DATA.products.length;
    catBar.innerHTML = [
      `<button type="button" class="filter-btn" data-filter-cat="all" aria-pressed="true">All Categories <span class="fb-count">${allCount}</span></button>`,
      ...DATA.categories.map(c => {
        const cnt = DATA.products.filter(p => p.cat === c.id).length;
        return `<button type="button" class="filter-btn" data-filter-cat="${esc(c.id)}" aria-pressed="false">${esc(c.name)} <span class="fb-count">${cnt}</span></button>`;
      })
    ].join('');
  }

  const authBar = document.getElementById('authBrandFilterBar');
  if (authBar) {
    authBar.innerHTML = [
      `<button type="button" class="filter-btn" data-filter-brand="all" aria-pressed="true">All Brands</button>`,
      ...AUTHORISED_BRANDS.map(b =>
        `<button type="button" class="filter-btn filter-btn-auth" data-filter-brand="${esc(b.id)}" aria-pressed="false">${esc(b.name)}</button>`
      )
    ].join('');
  }

  const oemBar = document.getElementById('oemFilterBar');
  if (oemBar) {
    const oemWithProducts = BRANDS.filter(b => !b.authorized && brandProductCount(b.id) > 0);
    oemBar.innerHTML = [
      ...oemWithProducts.map(b => {
        const cnt = brandProductCount(b.id);
        return `<button type="button" class="filter-btn" data-filter-brand="${esc(b.id)}" aria-pressed="false">${esc(b.name)} <span class="fb-count">${cnt}</span></button>`;
      }),
      `<button type="button" class="filter-btn" data-filter-brand="other" aria-pressed="false">Other brands <span class="fb-count">${brandProductCount('other')}</span></button>`
    ].join('');
  }
}

function syncOemBarVisibility() {
  const oemBar = document.getElementById('oemFilterBar');
  const toggleBtn = document.getElementById('oemToggleBtn');
  if (!oemBar || !toggleBtn) return;
  oemBar.hidden = !state.oemExpanded;
  toggleBtn.setAttribute('aria-expanded', state.oemExpanded ? 'true' : 'false');
  toggleBtn.textContent = state.oemExpanded ? 'Hide Catalogue OEM Brands' : 'Show Catalogue OEM Brands';
}

function syncCatalogFilterButtons() {
  // Toggle attributes in-place so activeElement focus NEVER moves
  document.querySelectorAll('#catFilterBar [data-filter-cat]').forEach(btn => {
    const active = btn.dataset.filterCat === state.catFilter;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  document.querySelectorAll('[data-filter-brand]').forEach(btn => {
    const active = btn.dataset.filterBrand === state.brandFilter;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
}

function getFilteredProducts() {
  const q = state.searchQuery.trim().toLowerCase();
  const filtered = DATA.products.filter(p => {
    if (state.catFilter !== 'all' && p.cat !== state.catFilter) return false;
    if (!productHasBrand(p, state.brandFilter)) return false;
    if (!q) return true;

    const cat = catMeta(p.cat);
    const haystack = [
      p.name,
      p.subtitle,
      cat ? cat.name : '',
      ...(p.tags || []),
      ...(p.models || []),
      ...productBrandNames(p)
    ].join(' ').toLowerCase();

    return haystack.includes(q);
  });

  const sorted = [...filtered];
  if (state.sortBy === 'az') {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  } else if (state.sortBy === 'za') {
    sorted.sort((a, b) => b.name.localeCompare(a.name));
  } else if (state.sortBy === 'models') {
    sorted.sort((a, b) => b.models.length - a.models.length || a.name.localeCompare(b.name));
  } else {
    sorted.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  }
  return sorted;
}

function renderCatalogView() {
  const grid = document.getElementById('catalogGrid');
  const emptyEl = document.getElementById('catalogEmptyState');
  const banner = document.getElementById('catalogBrandBanner');
  const countEl = document.getElementById('catalogResultCount');
  const chipsEl = document.getElementById('activeFilterChips');
  const pageTitle = document.getElementById('catalogPageTitle');
  const pageSub = document.getElementById('catalogPageSub');
  const crumb = document.getElementById('catalogBreadcrumbCurrent');

  const activeCat = state.catFilter !== 'all' ? catMeta(state.catFilter) : null;
  const activeBrand = state.brandFilter !== 'all'
    ? (state.brandFilter === 'other' ? { id: 'other', name: 'Other OEM Brands', authorized: false } : brandMeta(state.brandFilter))
    : null;

  if (pageTitle && pageSub && crumb) {
    if (activeBrand) {
      pageTitle.textContent = `${activeBrand.name} Equipment`;
      pageSub.textContent = activeBrand.authorized
        ? `Authorised distribution for ${activeBrand.name}. Direct quotation and clinical specification support available.`
        : `Catalogue equipment lines featuring ${activeBrand.name} models.`;
      crumb.textContent = activeBrand.name;
    } else if (activeCat) {
      pageTitle.textContent = activeCat.name;
      pageSub.textContent = activeCat.blurb;
      crumb.textContent = activeCat.name;
    } else {
      pageTitle.textContent = 'Equipment Catalogue';
      pageSub.textContent = 'Filter across 8 clinical divisions, equipment manufacturers, or search by model code and specification.';
      crumb.textContent = 'Equipment Catalogue';
    }
  }

  // Brand Banner
  if (banner) {
    if (activeBrand) {
      const cnt = brandProductCount(activeBrand.id);
      const logoMarkup = activeBrand.logo
        ? `<div class="bb-logo-wrap"><img src="img/brands/${esc(activeBrand.logo)}" alt="${esc(activeBrand.name)}"></div>`
        : '';
      const statusText = activeBrand.authorized
        ? (cnt > 0 ? `${cnt} matching products` : 'Authorised Brand Partner · Supplied on direct request')
        : `${cnt} matching catalogue product${cnt === 1 ? '' : 's'}`;

      banner.hidden = false;
      banner.innerHTML = `
        <div class="bb-left">
          ${logoMarkup}
          <div>
            <span class="bb-tag">${activeBrand.authorized ? 'Authorised Brand Partner' : 'Catalogue Manufacturer'}</span>
            <h2>${esc(activeBrand.name)}</h2>
            <p>${esc(statusText)}</p>
          </div>
        </div>
        <button type="button" class="btn btn-outline btn-sm" data-clear-filter="brand">Show All Brands</button>`;
    } else {
      banner.hidden = true;
      banner.innerHTML = '';
    }
  }

  // Clear-filter chips
  if (chipsEl) {
    const chipParts = [];
    if (activeCat) {
      chipParts.push(`<button type="button" class="filter-chip" data-clear-filter="cat">Category: ${esc(activeCat.name)} ×</button>`);
    }
    if (activeBrand) {
      chipParts.push(`<button type="button" class="filter-chip" data-clear-filter="brand">Brand: ${esc(activeBrand.name)} ×</button>`);
    }
    if (state.searchQuery.trim()) {
      chipParts.push(`<button type="button" class="filter-chip" data-clear-filter="search">Search: "${esc(state.searchQuery.trim())}" ×</button>`);
    }
    if (chipParts.length) {
      chipsEl.hidden = false;
      chipsEl.innerHTML = chipParts.join('') + `<button type="button" class="clear-all-btn" data-clear-filter="all">Clear all</button>`;
    } else {
      chipsEl.hidden = true;
      chipsEl.innerHTML = '';
    }
  }

  const results = getFilteredProducts();
  if (countEl) {
    countEl.textContent = `Showing ${results.length} of ${DATA.products.length} products`;
  }

  if (results.length > 0) {
    if (grid) {
      grid.hidden = false;
      grid.innerHTML = results.map(renderProductCardHTML).join('');
    }
    if (emptyEl) {
      emptyEl.hidden = true;
      emptyEl.innerHTML = '';
    }
  } else {
    if (grid) {
      grid.hidden = true;
      grid.innerHTML = '';
    }
    if (emptyEl) {
      emptyEl.hidden = false;
      if (activeBrand && brandProductCount(activeBrand.id) === 0) {
        const logoHtml = activeBrand.logo
          ? `<img class="empty-brand-logo" src="img/brands/${esc(activeBrand.logo)}" alt="${esc(activeBrand.name)}">`
          : '';
        const msg = `Hello ${COMPANY.name}, I would like quotation and product availability details for ${activeBrand.name} medical equipment.`;
        emptyEl.innerHTML = `
          ${logoHtml}
          <h2>${esc(activeBrand.name)} — Supplied on Request</h2>
          <p>
            Genuine ${esc(activeBrand.name)} systems, accessories, and clinical consumables are supplied directly to order with formal institutional quotations, 1-year installation warranty, and technician support.
          </p>
          <div class="empty-actions">
            <a class="btn btn-whatsapp" href="${esc(waUrl(msg))}" target="_blank" rel="noopener noreferrer">
              ${iconSVG('whatsapp')}
              <span>WhatsApp Quote for ${esc(activeBrand.name)}</span>
            </a>
            <a class="btn btn-primary" href="#contact">Contact Office</a>
            <button type="button" class="btn btn-outline" data-clear-filter="all">Browse 40 Catalogue Products</button>
          </div>`;
      } else {
        emptyEl.innerHTML = `
          <h2>No Matching Equipment Found</h2>
          <p>Try clearing one of your active filters or searching with a broader device or model keyword.</p>
          <div class="empty-actions">
            <button type="button" class="btn btn-primary" data-clear-filter="all">Reset All Filters</button>
            <a class="btn btn-whatsapp" href="${esc(waUrl(`Hello ${COMPANY.name}, I need assistance sourcing: ${state.searchQuery || 'medical equipment'}.`))}" target="_blank" rel="noopener noreferrer">
              ${iconSVG('whatsapp')}
              <span>Ask Our Sales Team</span>
            </a>
          </div>`;
      }
    }
  }
  observeReveals();
}

/* ============ PRODUCT DETAIL PAGE ============ */
function renderProductDetailPage(productId) {
  const root = document.getElementById('productDetailRoot');
  if (!root) return;
  const p = DATA.products.find(x => x.id === productId);
  if (!p) {
    root.innerHTML = `<div class="empty-state"><h2>Product Not Found</h2><p>Return to the equipment catalogue to browse available items.</p><a class="btn btn-primary" href="#products">Open Catalogue</a></div>`;
    return;
  }

  const cat = catMeta(p.cat);
  const brandNames = productBrandNames(p);
  let detailQty = 1;
  const firstModel = p.models[0] || '';

  const mediaHtml = p.image
    ? `<img src="img/${esc(p.image)}" alt="${esc(p.name)}">`
    : `<div class="pc-placeholder">${iconSVG(cat ? cat.icon : 'monitor')}<span>${esc(cat ? cat.name : 'Clinical Equipment')}</span></div>`;

  const specsRows = [
    ['Brands', brandNames.join(', ')],
    ...Object.entries(p.specs || {})
  ];

  const related = DATA.products.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 4);

  root.innerHTML = `
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="#home">Home</a>
      <span aria-hidden="true">/</span>
      <a href="#products">Products</a>
      <span aria-hidden="true">/</span>
      <a href="#products/${esc(p.cat)}">${esc(cat ? cat.name : p.cat)}</a>
      <span aria-hidden="true">/</span>
      <span>${esc(p.name)}</span>
    </nav>

    <div class="detail-hero-grid">
      <div class="detail-media-card">
        <div class="detail-img-stage">${mediaHtml}</div>
      </div>

      <div class="detail-info-card">
        <div class="detail-badge-bar">
          <a class="detail-cat-badge" href="#products/${esc(p.cat)}">${esc(cat ? cat.name : p.cat)}</a>
          ${(p.certs || []).map(c => `<span class="detail-cert-badge">${esc(c)} Certified</span>`).join('')}
        </div>
        <h1>${esc(p.name)}</h1>
        <p class="detail-sub">${esc(p.subtitle)}</p>

        <div class="detail-tags">
          ${(p.tags || []).map(t => `<span class="detail-tag">${esc(t)}</span>`).join('')}
        </div>

        <div class="detail-purchase-box">
          <div class="detail-picker-row">
            <div>
              <label for="detailModelSelect">Select Model (${p.models.length} option${p.models.length === 1 ? '' : 's'})</label>
              <select id="detailModelSelect">
                ${p.models.map(m => `<option value="${esc(m)}">${esc(m)} — ${esc(modelBrandLabel(m))}</option>`).join('')}
              </select>
            </div>
            <div>
              <label id="detailQtyLabel">Quantity</label>
              <div class="qty-stepper" aria-labelledby="detailQtyLabel">
                <button type="button" id="detailQtyMinus" aria-label="Decrease quantity">−</button>
                <span id="detailQtyVal">1</span>
                <button type="button" id="detailQtyPlus" aria-label="Increase quantity">+</button>
              </div>
            </div>
          </div>

          <div class="detail-cta-row">
            <button type="button" class="btn btn-primary btn-lg" id="detailAddEnquiryBtn">+ Add to Enquiry</button>
            <a class="btn btn-whatsapp btn-lg" id="detailWaBtn" href="#" target="_blank" rel="noopener noreferrer">
              ${iconSVG('whatsapp')}
              <span>WhatsApp Quote</span>
            </a>
          </div>
          <p class="detail-warranty-note">Standard 1-year warranty from installation date · Onsite technician demonstration available.</p>
        </div>
      </div>
    </div>

    <div class="detail-panels-grid">
      <section class="detail-panel" aria-labelledby="specsHeading">
        <h2 id="specsHeading">Technical Specifications</h2>
        <table class="specs-table">
          <tbody>
            ${specsRows.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}
          </tbody>
        </table>
      </section>

      <section class="detail-panel" aria-labelledby="featuresHeading">
        <h2 id="featuresHeading">Key Clinical Features &amp; Available Models</h2>
        <ul class="features-list">
          ${(p.features || []).map(f => `<li>${esc(f)}</li>`).join('')}
        </ul>
        <h3 style="margin-top: 20px; margin-bottom: 10px; font-size: 14.5px;">Models &amp; OEM Manufacturers</h3>
        <div class="models-chip-list">
          ${p.models.map(m => {
            const bid = modelBrandId(m);
            const bLabel = modelBrandLabel(m);
            return `
              <div class="model-list-row">
                <strong>${esc(m)}</strong>
                <span class="model-brand-tag${bid ? '' : ' is-other'}">${esc(bLabel)}</span>
              </div>`;
          }).join('')}
        </div>
      </section>
    </div>

    ${related.length ? `
      <section aria-labelledby="relatedHeading">
        <div class="section-head">
          <div>
            <p class="section-eyebrow">Related Division Equipment</p>
            <h2 class="section-title" id="relatedHeading">More in ${esc(cat ? cat.name : '')}</h2>
          </div>
          <a class="btn btn-outline" href="#products/${esc(p.cat)}">View All in Division →</a>
        </div>
        <div class="product-grid">${related.map(renderProductCardHTML).join('')}</div>
      </section>` : ''}
  `;

  const modelSel = document.getElementById('detailModelSelect');
  const waBtn = document.getElementById('detailWaBtn');
  const qtyVal = document.getElementById('detailQtyVal');

  function refreshDetailWaLink() {
    if (!waBtn || !modelSel) return;
    const chosen = modelSel.value || firstModel;
    const brandName = modelBrandLabel(chosen);
    const msg = `Hello ${COMPANY.name}, please share a quotation for:\n• Product: ${p.name}\n• Selected Model: ${chosen} (${brandName})\n• Quantity: ${detailQty}`;
    waBtn.href = waUrl(msg);
  }

  refreshDetailWaLink();

  modelSel?.addEventListener('change', refreshDetailWaLink);
  document.getElementById('detailQtyMinus')?.addEventListener('click', () => {
    detailQty = Math.max(1, detailQty - 1);
    if (qtyVal) qtyVal.textContent = String(detailQty);
    refreshDetailWaLink();
  });
  document.getElementById('detailQtyPlus')?.addEventListener('click', () => {
    detailQty = Math.min(999, detailQty + 1);
    if (qtyVal) qtyVal.textContent = String(detailQty);
    refreshDetailWaLink();
  });
  document.getElementById('detailAddEnquiryBtn')?.addEventListener('click', () => {
    addToEnquiry(p.id, modelSel ? modelSel.value : firstModel, detailQty);
  });
}

/* ============ ENQUIRY DRAWER RENDERING & EVENTS ============ */
function renderEnquiryItems() {
  const container = document.getElementById('enquiryItems');
  const sub = document.getElementById('enquiryDrawerSub');
  if (!container) return;

  const totalUnits = enquiryItems.reduce((s, i) => s + i.qty, 0);
  if (sub) {
    sub.textContent = enquiryItems.length
      ? `${enquiryItems.length} item line${enquiryItems.length === 1 ? '' : 's'} (${totalUnits} unit${totalUnits === 1 ? '' : 's'}) · Formal quote without online payment.`
      : 'No payment or prices required — add equipment models to request a formal quotation.';
  }

  if (!enquiryItems.length) {
    container.innerHTML = `<div class="drawer-empty">Your enquiry list is empty. Browse our catalogue and click <strong>+ Enquiry</strong> on any device.</div>`;
    return;
  }

  container.innerHTML = enquiryItems.map(item => {
    const product = DATA.products.find(p => p.id === item.id);
    if (!product) return '';
    return `
      <div class="enq-item">
        <div class="enq-item-top">
          <a class="enq-item-title" href="#product/${esc(product.id)}" data-close-drawer-nav>${esc(product.name)}</a>
          <button type="button" class="enq-remove" data-enq-remove="${esc(item.uid)}" aria-label="Remove ${esc(product.name)}">Remove</button>
        </div>
        <div class="enq-item-controls">
          <select class="enq-model-select" data-enq-model-uid="${esc(item.uid)}" aria-label="Select model for ${esc(product.name)}">
            ${product.models.map(m => `<option value="${esc(m)}"${m === item.model ? ' selected' : ''}>${esc(m)} (${esc(modelBrandLabel(m))})</option>`).join('')}
          </select>
          <div class="enq-qty-box">
            <button type="button" data-enq-dec="${esc(item.uid)}" aria-label="Decrease quantity of ${esc(product.name)}">−</button>
            <span>${item.qty}</span>
            <button type="button" data-enq-inc="${esc(item.uid)}" aria-label="Increase quantity of ${esc(product.name)}">+</button>
          </div>
        </div>
      </div>`;
  }).join('');
}

function populateEnquiryFormInputs() {
  const n = document.getElementById('enqName');
  const o = document.getElementById('enqOrg');
  const p = document.getElementById('enqPhone');
  const t = document.getElementById('enqNotes');
  if (n) n.value = enquiryMeta.name;
  if (o) o.value = enquiryMeta.org;
  if (p) p.value = enquiryMeta.phone;
  if (t) t.value = enquiryMeta.notes;
}

function openEnquiryDrawer(triggerEl = null) {
  closeAllMegaMenus(false);
  const drawer = document.getElementById('enquiryDrawer');
  const backdrop = document.getElementById('enquiryBackdrop');
  if (!drawer || !backdrop) return;
  lastFocusBeforeDrawer = triggerEl || document.activeElement;
  drawer.hidden = false;
  backdrop.hidden = false;
  document.getElementById('headerEnquiryBtn')?.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
  document.getElementById('closeEnquiryBtn')?.focus();
}

function closeEnquiryDrawer(restoreFocus = true) {
  const drawer = document.getElementById('enquiryDrawer');
  const backdrop = document.getElementById('enquiryBackdrop');
  if (!drawer || drawer.hidden) return;
  drawer.hidden = true;
  if (backdrop) backdrop.hidden = true;
  document.getElementById('headerEnquiryBtn')?.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
  if (restoreFocus && lastFocusBeforeDrawer && typeof lastFocusBeforeDrawer.focus === 'function') {
    lastFocusBeforeDrawer.focus();
  }
  lastFocusBeforeDrawer = null;
}

function buildEnquiryMessageText() {
  const lines = [
    `Quotation Enquiry — ${COMPANY.name}`,
    '',
    'Requested Equipment:'
  ];
  enquiryItems.forEach((item, idx) => {
    const product = DATA.products.find(p => p.id === item.id);
    if (!product) return;
    lines.push(`${idx + 1}. ${product.name} | Model: ${item.model} (${modelBrandLabel(item.model)}) | Qty: ${item.qty}`);
  });
  lines.push('');
  lines.push(`Name: ${enquiryMeta.name.trim() || 'Not provided'}`);
  if (enquiryMeta.org.trim()) lines.push(`Organisation: ${enquiryMeta.org.trim()}`);
  if (enquiryMeta.phone.trim()) lines.push(`Phone: ${enquiryMeta.phone.trim()}`);
  if (enquiryMeta.notes.trim()) lines.push(`Notes: ${enquiryMeta.notes.trim()}`);
  return lines.join('\n');
}

function dispatchEnquiry(channel) {
  const fb = document.getElementById('enqFeedback');
  if (!enquiryItems.length) {
    if (fb) {
      fb.hidden = false;
      fb.classList.remove('is-ok');
      fb.textContent = 'Please add at least one product to your enquiry list first.';
    }
    return;
  }
  if (!enquiryMeta.name.trim()) {
    if (fb) {
      fb.hidden = false;
      fb.classList.remove('is-ok');
      fb.textContent = 'Please enter your name before sending the quotation request.';
    }
    document.getElementById('enqName')?.focus();
    return;
  }

  const body = buildEnquiryMessageText();
  if (fb) {
    fb.hidden = false;
    fb.classList.add('is-ok');
    fb.textContent = channel === 'wa' ? 'Opening WhatsApp with your enquiry details...' : 'Opening your email app with your enquiry details...';
  }

  if (channel === 'wa') {
    window.open(waUrl(body), '_blank', 'noopener,noreferrer');
  } else {
    const subject = encodeURIComponent(`Equipment Quotation Enquiry — ${enquiryMeta.org.trim() || enquiryMeta.name.trim()}`);
    window.location.href = `mailto:${COMPANY.email}?subject=${subject}&body=${encodeURIComponent(body)}`;
  }
}

/* ============ SEARCH, TOAST & FORM BINDINGS ============ */
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('liveToast');
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 2600);
}

function syncSearchInputs(val, sourceId) {
  state.searchQuery = val;
  ['globalSearchInput', 'mobileSearchInput', 'catalogSearchInput'].forEach(id => {
    const el = document.getElementById(id);
    if (el && id !== sourceId && el.value !== val) el.value = val;
  });
  const gClear = document.getElementById('globalSearchClear');
  const mClear = document.getElementById('mobileSearchClear');
  if (gClear) gClear.hidden = !val;
  if (mClear) mClear.hidden = !val;
}

function injectStaticWhatsAppIcons() {
  document.querySelectorAll('.wa-icon-slot[data-icon="whatsapp"]').forEach(slot => {
    slot.innerHTML = iconSVG('whatsapp');
  });
}

function initEvents() {
  // Hash navigation (native Back/Forward preserved cleanly)
  window.addEventListener('hashchange', handleHashChange);

  // Mega menus
  document.getElementById('btnMegaProducts')?.addEventListener('click', e => {
    e.stopPropagation();
    openMegaMenu('megaProducts', 'btnMegaProducts');
  });
  document.getElementById('btnMegaBrands')?.addEventListener('click', e => {
    e.stopPropagation();
    openMegaMenu('megaBrands', 'btnMegaBrands');
  });
  document.addEventListener('click', e => {
    if (openMegaId && !e.target.closest('.mega-item')) {
      closeAllMegaMenus(false);
    }
  });

  // Escape key discipline: ONLY closes an open menu or drawer; does NOTHING when nothing is open
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (openMegaId) {
      e.preventDefault();
      closeAllMegaMenus(true);
      return;
    }
    const drawer = document.getElementById('enquiryDrawer');
    if (drawer && !drawer.hidden) {
      e.preventDefault();
      closeEnquiryDrawer(true);
    }
  });

  if (window.matchMedia) {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', syncHeroRotationState);
    }
  }

  // Global "+ Enquiry" button handler (works across Home & Catalogue without triggering card navigation)
  document.addEventListener('click', e => {
    const addBtn = e.target.closest('[data-add-enquiry]');
    if (addBtn) {
      e.preventDefault();
      e.stopPropagation();
      addToEnquiry(addBtn.dataset.addEnquiry, addBtn.dataset.defaultModel, 1);
      return;
    }

    const clearBtn = e.target.closest('[data-clear-filter]');
    if (clearBtn) {
      const mode = clearBtn.dataset.clearFilter;
      if (mode === 'cat') state.catFilter = 'all';
      else if (mode === 'brand') state.brandFilter = 'all';
      else if (mode === 'search') syncSearchInputs('', 'clearBtn');
      else if (mode === 'all') {
        state.catFilter = 'all';
        state.brandFilter = 'all';
        syncSearchInputs('', 'clearBtn');
      }
      syncCatalogFilterButtons();
      renderCatalogView();
      return;
    }

    if (e.target.closest('[data-close-drawer-nav]')) {
      closeEnquiryDrawer(false);
    }
  });

  // Catalogue Filter Buttons (keep focus directly on clicked button!)
  document.getElementById('catFilterBar')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-filter-cat]');
    if (!btn) return;
    state.catFilter = btn.dataset.filterCat;
    syncCatalogFilterButtons();
    renderCatalogView();
  });

  ['authBrandFilterBar', 'oemFilterBar'].forEach(barId => {
    document.getElementById(barId)?.addEventListener('click', e => {
      const btn = e.target.closest('[data-filter-brand]');
      if (!btn) return;
      state.brandFilter = btn.dataset.filterBrand;
      syncCatalogFilterButtons();
      renderCatalogView();
    });
  });

  document.getElementById('oemToggleBtn')?.addEventListener('click', () => {
    state.oemExpanded = !state.oemExpanded;
    syncOemBarVisibility();
  });

  document.getElementById('catalogSortSelect')?.addEventListener('change', e => {
    state.sortBy = e.target.value || 'featured';
    renderCatalogView();
  });

  // Search inputs (NEVER push history entries while typing!)
  ['globalSearchInput', 'mobileSearchInput', 'catalogSearchInput'].forEach(inputId => {
    const inputEl = document.getElementById(inputId);
    if (!inputEl) return;
    inputEl.addEventListener('input', e => {
      const val = e.target.value;
      syncSearchInputs(val, inputId);
      if (state.view === 'products') {
        renderCatalogView();
      } else if (val.trim().length >= 2) {
        // Switch silently with replaceState so typing NEVER creates extra history entries
        try {
          history.replaceState(null, '', '#products');
        } catch (err) {}
        applyRoute({ view: 'products', catFilter: state.catFilter, brandFilter: state.brandFilter }, false);
      }
    });
  });

  ['headerSearchForm', 'mobileSearchForm'].forEach(formId => {
    document.getElementById(formId)?.addEventListener('submit', e => {
      e.preventDefault();
      if (location.hash !== '#products') {
        location.hash = '#products';
      } else {
        renderCatalogView();
      }
    });
  });

  ['globalSearchClear', 'mobileSearchClear'].forEach(btnId => {
    document.getElementById(btnId)?.addEventListener('click', () => {
      syncSearchInputs('', 'clear');
      if (state.view === 'products') renderCatalogView();
    });
  });

  // Enquiry Drawer Open / Close & Item Controls
  document.getElementById('headerEnquiryBtn')?.addEventListener('click', e => openEnquiryDrawer(e.currentTarget));
  document.getElementById('mobEnquiryTabBtn')?.addEventListener('click', e => openEnquiryDrawer(e.currentTarget));
  document.getElementById('closeEnquiryBtn')?.addEventListener('click', () => closeEnquiryDrawer(true));
  document.getElementById('enquiryBackdrop')?.addEventListener('click', () => closeEnquiryDrawer(true));
  document.getElementById('clearEnquiryBtn')?.addEventListener('click', clearEnquiryItems);
  document.getElementById('enqSendWaBtn')?.addEventListener('click', () => dispatchEnquiry('wa'));
  document.getElementById('enqSendMailBtn')?.addEventListener('click', () => dispatchEnquiry('mail'));

  const itemsContainer = document.getElementById('enquiryItems');
  itemsContainer?.addEventListener('click', e => {
    const inc = e.target.closest('[data-enq-inc]');
    if (inc) { updateEnquiryItemQty(inc.dataset.enqInc, 1); return; }
    const dec = e.target.closest('[data-enq-dec]');
    if (dec) { updateEnquiryItemQty(dec.dataset.enqDec, -1); return; }
    const rem = e.target.closest('[data-enq-remove]');
    if (rem) { removeEnquiryItem(rem.dataset.enqRemove); }
  });
  itemsContainer?.addEventListener('change', e => {
    const sel = e.target.closest('[data-enq-model-uid]');
    if (sel) changeEnquiryItemModel(sel.dataset.enqModelUid, sel.value);
  });

  // Persist typed drawer buyer info across qty/model edits & reloads
  [
    ['enqName', 'name'],
    ['enqOrg', 'org'],
    ['enqPhone', 'phone'],
    ['enqNotes', 'notes']
  ].forEach(([elId, key]) => {
    document.getElementById(elId)?.addEventListener('input', e => {
      enquiryMeta[key] = e.target.value;
      saveEnquiryMeta();
    });
  });

  // Contact page form actions
  function submitContact(channel) {
    const name = (document.getElementById('cfName')?.value || '').trim();
    const org = (document.getElementById('cfOrg')?.value || '').trim();
    const phone = (document.getElementById('cfPhone')?.value || '').trim();
    const email = (document.getElementById('cfEmail')?.value || '').trim();
    const notes = (document.getElementById('cfNotes')?.value || '').trim();
    const fb = document.getElementById('cfFeedback');

    if (!name || !phone || !notes) {
      if (fb) {
        fb.hidden = false;
        fb.classList.remove('is-ok');
        fb.textContent = 'Please complete Name, Phone Number, and Requirement Details.';
      }
      return;
    }

    const msg = [
      `Contact & Quotation Request — ${COMPANY.name}`,
      `Name: ${name}`,
      org ? `Organisation: ${org}` : null,
      `Phone: ${phone}`,
      email ? `Email: ${email}` : null,
      '',
      `Requirements:\n${notes}`
    ].filter(Boolean).join('\n');

    if (fb) {
      fb.hidden = false;
      fb.classList.add('is-ok');
      fb.textContent = channel === 'wa' ? 'Opening WhatsApp...' : 'Opening email composer...';
    }

    if (channel === 'wa') {
      window.open(waUrl(msg), '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(`Quotation Request — ${org || name}`)}&body=${encodeURIComponent(msg)}`;
    }
  }
  document.getElementById('cfSendWa')?.addEventListener('click', () => submitContact('wa'));
  document.getElementById('cfSendEmail')?.addEventListener('click', () => submitContact('mail'));
}

/* ============ BOOTSTRAP ============ */
function init() {
  injectStaticWhatsAppIcons();
  buildMegaMenus();
  buildHome();
  buildCatalogFilterButtons();
  populateEnquiryFormInputs();
  updateEnquiryBadges();
  renderEnquiryItems();
  initEvents();

  const initialRoute = parseHashRoute(location.hash);
  applyRoute(initialRoute, false);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
