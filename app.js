/* Charge EV Premium Mobile - version corrigée */
const AMPERAGES=[8,10,12,14,16,20,25,32];
const RENDEMENT=1.00;
function sauvegarder() {

    [
        'capacite',
        'puissanceMax',
        'autonomie',
        'actuel',
        'cible',
        'amp',
        'phase'
    ].forEach(id => {

        const e =
            document.getElementById(id);

        if (e) {

            localStorage.setItem(
                id,
                e.value
            );

        }

    });

}
                                                                                         );}
function chargerPreferences() {

    [
        'capacite',
        'puissanceMax',
        'autonomie',
        'actuel',
        'cible',
        'amp',
        'phase'
    ].forEach(id => {

        const v =
            localStorage.getItem(id);

        const e =
            document.getElementById(id);

        if (
            v !== null &&
            e
        ) {

            e.value = v;

        }

    });

}

function changeValue(id,delta){const e=document.getElementById(id);let v=parseInt(e.value)+delta;v=Math.max(parseInt(e.min),v);v=Math.min(parseInt(e.max),v);e.value=v;update();}
function setPhase(mode){document.getElementById('phase').value=mode;document.querySelectorAll('.phase-btn').forEach(b=>b.classList.remove('selected'));document.querySelectorAll('.phase-btn')[mode==='mono'?0:1]?.classList.add('selected');update();}
function setAmp(v){if(!AMPERAGES.includes(v))v=8;document.getElementById('amp').value=v;document.querySelectorAll('.amp-btn').forEach(b=>{b.classList.remove('selected');if(b.textContent.trim()===v+'A')b.classList.add('selected');});update();}
function update(){const capacite=parseFloat(document.getElementById('capacite')?.value)||45;const puissanceMaxVehicule=parseFloat(document.getElementById('puissanceMax')?.value)||11;const autonomieMax =
    parseFloat(
        document.getElementById('autonomie')?.value
    ) || 300;const actuel=parseInt(document.getElementById('actuel')?.value)||0;const cible=parseInt(document.getElementById('cible')?.value)||0;const amp=parseInt(document.getElementById('amp')?.value)||8;const phase=document.getElementById('phase')?.value||'tri';
document.getElementById('actuelValue').textContent=actuel+'%';document.getElementById('cibleValue').textContent=cible+'%';
if(cible<=actuel){document.getElementById('temps').textContent='0 h 00 min';document.getElementById('energie').textContent='Énergie chargée : 0,0 kWh';document.getElementById('puissance').textContent='Puissance utilisée : 0,0 kW';document.getElementById('puissanceInstallation').textContent='Installation : --';document.getElementById('puissanceVehicule').textContent='Véhicule : '+puissanceMaxVehicule.toFixed(1).replace('.',',')+' kW max';document.getElementById('puissanceReelle').textContent='Puissance utilisée : 0,0 kW';document.getElementById('etat').textContent='✅ Niveau atteint';sauvegarder();return;}
const energie=((cible-actuel)*capacite)/100;const kilometres =
    (energie / capacite)
    * autonomieMax;
                  const vehiculeMonophase=puissanceMaxVehicule<8;let puissanceInstallation=(phase==='mono'||vehiculeMonophase)?(230*amp)/1000:(1.732*400*amp)/1000;puissanceInstallation*=RENDEMENT;const puissanceUtilisee=Math.min(puissanceInstallation,puissanceMaxVehicule);
if(puissanceUtilisee<=0){document.getElementById('temps').textContent='--';return;}
const heures=energie/puissanceUtilisee;let h=Math.floor(heures);let m=Math.round((heures-h)*60);if(m>=60){h++;m=0;}
document.getElementById('temps').textContent=h+' h '+String(m).padStart(2,'0')+' min';document.getElementById('energie').textContent='Énergie chargée : '+energie.toFixed(1).replace('.',',')+' kWh';
                  const autonomieFinale =
    (cible / 100)
    * autonomieMax;
                  document.getElementById(
    'kilometres'
).textContent =
    'Chargée pour : '
    + Math.round(autonomieFinale)
    + ' kms';
                  document.getElementById('puissance').textContent='Puissance utilisée : '+puissanceUtilisee.toFixed(1).replace('.',',')+' kW';const type=(phase==='mono'||vehiculeMonophase)?'1Φ':'3Φ';document.getElementById('puissanceInstallation').textContent='Installation : '+type+' à '+amp+' A ('+puissanceInstallation.toFixed(1).replace('.',',')+' kW)';document.getElementById('puissanceVehicule').textContent='Véhicule : '+puissanceMaxVehicule.toFixed(1).replace('.',',')+' kW max';document.getElementById('puissanceReelle').textContent='Puissance utilisée : '+puissanceUtilisee.toFixed(1).replace('.',',')+' kW';document.getElementById('etat').textContent=puissanceUtilisee<4?'🟢 Charge lente':(puissanceUtilisee<11?'🟡 Charge accélérée':'⚡ Charge rapide AC');sauvegarder();}
document.addEventListener('DOMContentLoaded',() => {

    chargerPreferences();

    setAmp(
        parseInt(
            document.getElementById('amp')?.value
        ) || 8
    );

    setPhase(
        document.getElementById('phase')?.value
        || 'tri'
    );

    update();

});

let deferredPrompt;

window.addEventListener(
    "beforeinstallprompt",
    (e) => {

        e.preventDefault();

        deferredPrompt = e;

        const btn =
            document.getElementById(
                "installBtn"
            );

        if (!btn) return;

        btn.style.display = "flex";

        btn.addEventListener(
            "click",
            async () => {

                deferredPrompt.prompt();

                await deferredPrompt.userChoice;

                deferredPrompt = null;

                btn.style.display =
                    "none";
            }
        );
    }
);
document.addEventListener(
    "DOMContentLoaded",
    () => {

        const isAndroid =
            /Android/i.test(
                navigator.userAgent
            );

        const apkCard =
            document.getElementById(
                "apkCard"
            );

        if (
            isAndroid &&
            apkCard
        ) {

            apkCard.style.display =
                "block";

        }
function isAPK() {

    return (
        window.Capacitor &&
        window.Capacitor.isNativePlatform &&
        window.Capacitor.isNativePlatform()
    );

}
        document.addEventListener(
    "DOMContentLoaded",
    () => {

        if (isAPK()) {

            const installCard =
                document.getElementById(
                    "installCard"
                );

            const apkCard =
                document.getElementById(
                    "apkCard"
                );

            if (installCard)
                installCard.style.display =
                    "none";

            if (apkCard)
                apkCard.style.display =
                    "none";
        }

    }
);
    }
);
