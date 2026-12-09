import { createFileRoute } from '@tanstack/react-router';
import { useReducer, useState } from 'react';
import { Activity, Bell, BatteryFull, Check, CheckCheck, CircleCheck, Flame, Info, LocateFixed, MapPin, Radio, Settings2, ShieldCheck, Smartphone, Map as MapIcon, ArrowLeft, Megaphone, TriangleAlert, Watch, Wifi, X, Phone, Footprints, House, Wind } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import AreaMap from '@/components/firealert/AreaMap';
import { scenarios, phoneSafety, volunteerStation, getMeasurements, initialSimulationState, simulationReducer, type ScenarioId, type PhoneScreen } from '@/lib/firealert';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'FireAlert · Εθελοντής πυροπροστασίας στις Μουρνιές' },
    { name: 'description', content: 'Ακαδημαϊκή προσομοίωση για τον Νίκο, εθελοντή πυροπροστασίας στις Μουρνιές Χανίων, με αισθητήρα FA-02 και συγχρονισμένες ειδοποιήσεις.' },
    { property: 'og:title', content: 'FireAlert · Εθελοντής πυροπροστασίας' },
    { property: 'og:description', content: 'Προσομοιωμένες προειδοποιήσεις και οδηγίες προστασίας εθελοντή στις Μουρνιές Χανίων.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }), component: Index,
});
const scenarioIds: ScenarioId[] = ['normal', 'possible', 'official'];
const safety = [
  { icon: House, title: 'Μείνετε σε ασφαλές σημείο', text: 'Αποφύγετε δασικές περιοχές, καπνό και δρόμους που οδηγούν προς τη φωτιά. Μην πλησιάζετε για να παρακολουθήσετε ή να φωτογραφίσετε.' },
  { icon: Wind, title: 'Προστατευτείτε από τον καπνό', text: 'Εφόσον ο χώρος είναι ασφαλής, κλείστε πόρτες και παράθυρα. Αποφύγετε την εισπνοή καπνού και φροντίστε παιδιά, ηλικιωμένους και άτομα με αναπνευστικά προβλήματα.' },
  { icon: Footprints, title: 'Ακολουθήστε τις οδηγίες των αρχών', text: 'Ελέγξτε τις πραγματικές ανακοινώσεις των αρμόδιων αρχών και τα μηνύματα του 112. Σε εντολή εκκένωσης, ακολουθήστε την υποδεικνυόμενη διαδρομή.' },
  { icon: Phone, title: 'Σε πραγματικό κίνδυνο, καλέστε 112', text: 'Δώστε την ακριβή θέση σας και περιγράψτε τι βλέπετε. Το FireAlert δεν επικοινωνεί με το 112 και δεν αποστέλλει πραγματικές ειδοποιήσεις.' },
];
function Index() {
  const [{ scenario, acknowledged, notificationVersion, timestamp }, dispatch] = useReducer(simulationReducer, initialSimulationState);
  const [selected, setSelected] = useState<number | null>(null);
  const [panel, setPanel] = useState<'safety' | 'about' | null>(null);
  const [recenter, setRecenter] = useState(0);
  const [screen, setScreen] = useState<PhoneScreen>('home');
  const current = scenarios[scenario];
  const measurements = getMeasurements(scenario);
  const StatusIcon = scenario === 'normal' ? ShieldCheck : TriangleAlert;
  function changeScenario(next: ScenarioId) {
    dispatch({ type: 'scenario', scenario: next, timestamp: new Date().toLocaleTimeString('el-GR', { timeZone: 'Europe/Athens', hour12: false }) });
  }
  return <>
    <header className="app-header"><div className="header-inner">
      <div className="flex items-center"><div className="brand"><div className="brand-icon"><Flame size={26} /></div><span>Fire<span>Alert</span></span></div><div className="header-divider" /><span className="header-title text-xs text-muted-foreground">Έγκαιρη ανίχνευση. Έγκαιρη προστασία.</span></div>
      <div className="flex items-center gap-4"><span className="prototype-tag"><span className="live-dot" />Ακαδημαϊκό πρωτότυπο</span><Button variant="ghost" size="icon" aria-label="Σχετικά με το πρωτότυπο" title="Σχετικά με το πρωτότυπο" onClick={() => setPanel('about')}><Info size={19} /></Button></div>
    </div></header>
    <main className="main-content">
      <div className="page-heading"><div><div className="eyebrow">Περιβάλλον προσομοίωσης</div><h1>FireAlert – Εθελοντής πυροπροστασίας</h1><p className="intro">Νίκος – Περιοχή περιπολίας: Μουρνιές Χανίων</p></div><div className="location-label"><MapPin size={17} className="text-primary" />Χανιά, Κρήτη</div></div>
      <div className="simulation-notice"><Info size={17} /><span><strong className="text-foreground">Μόνο για προσομοίωση.</strong> Όλα τα δεδομένα και οι προειδοποιήσεις είναι εικονικά. Δεν αποτελεί πραγματικό σύστημα έκτακτης ανάγκης.</span></div>
      <div className="workspace">
        <section className="phone-column" aria-label="Προσομοιωμένο κινητό">
          <div className="section-label"><span><Smartphone size={16} />Εφαρμογή κινητού</span><span className="connection-label"><i /> Ζωντανή προσομοίωση</span></div>
          <div className="phone"><div className="phone-screen">
            <div className="phone-status"><span>{timestamp.slice(0,5)}</span><div className="phone-island" /><span className="flex items-center gap-1"><Activity size={12} /><Wifi size={12} /><BatteryFull size={17} /></span></div>
            <div className="phone-top"><div><div className="phone-brand"><Flame size={23} />FireAlert</div><div className="phone-location">Προστασία από πυρκαγιές – Προσομοίωση</div></div><Bell size={20} className="text-muted-foreground" /></div>
            <div className="phone-body" data-testid={`phone-screen-${screen}`}>
            <div className={`risk-banner ${current.tone}`} role="status"><StatusIcon size={25} className="shrink-0" /><div><strong>{current.status}</strong><p>{current.label}</p></div>{acknowledged && <CheckCheck size={18} className="ml-auto shrink-0" aria-label="Η ειδοποίηση ελήφθη" />}</div>
            {screen === 'home' && <div className="phone-section"><div className="volunteer-card"><ShieldCheck size={20} /><div><h3>Εθελοντής πυροπροστασίας</h3><p>Περιοχή περιπολίας: Μουρνιές Χανίων</p></div></div><div className={`home-alert ${current.tone}`}><h3>{current.alertTitle}</h3><p><MapPin size={12} />{current.area}</p><p><TriangleAlert size={12} />{current.level}</p><p><Info size={12} />{current.confirmation}</p></div><Button className="safety-button" onClick={() => { setSelected(null); setScreen('map'); }}><MapIcon />Προβολή στον χάρτη</Button></div>}
            {screen === 'map' && <><h3 className="screen-title">Χάρτης περιοχής – Χανιά</h3>
            <div className="map-wrapper"><AreaMap scenario={scenario} selected={selected} onSelect={setSelected} recenter={recenter} /><div className="map-badge"><Radio size={12} className={`text-${current.tone === "safe" ? "safe" : current.tone === "warning" ? "warning" : "danger"}`} />FA-02 · Προσομοίωση</div><Button className="map-recenter" variant="outline" size="icon" title="Κεντράρισμα χάρτη" aria-label="Κεντράρισμα χάρτη" onClick={() => setRecenter(v => v+1)}><LocateFixed /></Button></div>
            <div className="map-legend"><span><i className="legend-dot" />Θέση Νίκου (εικονική)</span><span><Radio size={11} className="legend-sensor" />Αισθητήρας καπνού</span></div>
            {selected === volunteerStation.id && <section className="sensor-details" aria-label="Μετρήσεις αισθητήρων"><h3>Μετρήσεις αισθητήρων</h3><div className="sensor-heading"><strong>{volunteerStation.name} – {volunteerStation.code}</strong><span>Προσομοιωμένα δεδομένα</span></div><p className="measurement-note"><MapPin size={12} />{volunteerStation.description}</p><dl className="sensor-values"><div><dt>Θερμοκρασία:</dt><dd>{measurements.temperature}°C</dd></div><div><dt>Υγρασία:</dt><dd>{measurements.humidity}%</dd></div><div className={current.tone}><dt>Καπνός:</dt><dd>{measurements.smoke ? 'Ανιχνεύτηκε' : 'Δεν ανιχνεύτηκε'}</dd></div></dl><p className="measurement-note">Τελευταία μέτρηση: {timestamp}</p></section>}
             <div className="phone-section"><Button className="safety-button" onClick={() => setScreen('safety')}><ShieldCheck />Οδηγίες προστασίας εθελοντή</Button><Button variant="outline" className="safety-button" onClick={() => setScreen('home')}><House />Επιστροφή στην αρχική οθόνη</Button></div></>}
            {screen === 'safety' && <div className="phone-section"><h3 className="screen-title">Οδηγίες προστασίας εθελοντή</h3><ul className="phone-list">{phoneSafety.map(t => <li key={t}><ShieldCheck size={14} />{t}</li>)}</ul><Button className="safety-button" onClick={() => setScreen('warnings')}><Megaphone />Έλεγχος επίσημων προειδοποιήσεων</Button><Button variant="outline" className="safety-button" onClick={() => setScreen('map')}><ArrowLeft />Επιστροφή στον χάρτη</Button><Button variant="outline" className="safety-button" onClick={() => setScreen('home')}><House />Επιστροφή στην αρχική οθόνη</Button></div>}
            {screen === 'warnings' && <div className="phone-section"><h3 className="screen-title">Επίσημες προειδοποιήσεις</h3><div className="home-alert"><p><MapPin size={12} />Περιοχή: Μουρνιές Χανίων</p><p><Info size={12} />Εκπαιδευτική προσομοίωση.</p><p><X size={12} />Δεν γίνεται ζωντανός έλεγχος 112.</p><p><Phone size={12} />Για πραγματικές προειδοποιήσεις συμβουλευτείτε το 112 και την Πολιτική Προστασία.</p></div><Button variant="outline" className="safety-button" onClick={() => setScreen('map')}><ArrowLeft />Επιστροφή στον χάρτη</Button><Button variant="outline" className="safety-button" onClick={() => setScreen('home')}><House />Επιστροφή στην αρχική οθόνη</Button></div>}
            </div>
            <div className="phone-bottom"><div className="home-indicator" /></div>
          </div></div>
        </section>
        <aside className="right-column">
          <div className="section-label"><span><Watch size={16} />Έξυπνο ρολόι</span><span className="connection-label"><i /> Συγχρονισμένο</span></div>
          <div className="watch-area"><div className="watch-strap" /><div key={notificationVersion} className={`watch ${current.tone} ${scenario !== 'normal' && !acknowledged ? 'vibrating' : ''}`}><div className="watch-screen"><div className="watch-header"><Flame size={13} /><span>{timestamp.slice(0,5)}</span></div><StatusIcon size={29} className="watch-symbol" /><div aria-live="polite"><h3>{acknowledged ? 'Η ειδοποίηση ελήφθη' : current.short}</h3><p className="watch-message">{scenario === 'normal' ? 'Μουρνιές · Χαμηλός κίνδυνος' : scenario === 'possible' ? 'Μη επιβεβαιωμένη ένδειξη' : 'Φανταστική επίσημη προειδοποίηση'}</p><p className="watch-message">Προσομοίωση</p></div><>{acknowledged ? <div className="watch-confirmation" role="status"><CheckCheck size={12} />Επιβεβαιώθηκε</div> : <Button variant="secondary" className="watch-ack" onClick={() => dispatch({ type: 'acknowledge' })}><Check size={12} />Ελήφθη</Button>}</></div></div></div>
          <div className="watch-footnote"><Wifi size={12} />Ίδια ενημέρωση, σε κινητό και ρολόι</div>
          <section className="simulation-panel"><h2><Settings2 size={17} />Έλεγχος προσομοίωσης</h2><p className="panel-subtitle">Επιλέξτε ένα εικονικό περιβαλλοντικό σενάριο.</p>
            <div role="radiogroup" aria-label="Σενάρια προσομοίωσης">{scenarioIds.map(id => { const s = scenarios[id]; const Icon = id === 'normal' ? CircleCheck : id === 'possible' ? Flame : Bell; return <Button key={id} variant="ghost" role="radio" aria-checked={scenario === id} className={`scenario-button ${s.tone}`} onClick={() => changeScenario(id)}><span className="scenario-icon"><Icon size={19} /></span><span className="scenario-text"><strong>{s.title}</strong><small>{id === 'normal' ? '28°C · 48% υγρασία · Χωρίς καπνό' : id === 'possible' ? '39°C · 19% υγρασία · Ανίχνευση καπνού' : 'Φανταστικό σενάριο έκτακτης ανάγκης'}</small></span><span className="radio-circle" /></Button>; })}</div>
            <p className="panel-note"><Info size={12} />Η αλλαγή σεναρίου ενημερώνει άμεσα τις δύο συσκευές. Οι προειδοποιήσεις δεν προέρχονται από πραγματικές αρχές.</p>
            <div className={`risk-banner ${current.tone} mt-4 mx-0`}><StatusIcon size={18} className="shrink-0" /><p>{current.message}</p></div>
          </section>
        </aside>
      </div>
      <footer className="footer"><span><ShieldCheck size={13} />FireAlert · Ακαδημαϊκό πρωτότυπο τεχνολογικής εφικτότητας</span><span>Εικονικά δεδομένα. Πραγματική σημασία της πρόληψης.</span></footer>
    </main>
    <Sheet open={panel !== null} onOpenChange={open => { if (!open) setPanel(null); }}><SheetContent className="w-full sm:max-w-lg overflow-y-auto"><SheetHeader><div className="text-primary mb-3"><ShieldCheck size={30} /></div><SheetTitle>{panel === 'safety' ? 'Οδηγίες προστασίας' : 'Σχετικά με το FireAlert'}</SheetTitle><SheetDescription>{panel === 'safety' ? 'Γενική ενημέρωση για δασικές πυρκαγιές. Σε πραγματικό περιστατικό, προέχουν οι οδηγίες των αρμόδιων αρχών.' : 'Ακαδημαϊκό πρωτότυπο έγκαιρης ανίχνευσης δασικών πυρκαγιών και προστασίας εθελοντή στις Μουρνιές Χανίων.'}</SheetDescription></SheetHeader>
      {panel === 'safety' ? <div className="instructions">{safety.map(({ icon: Icon, title, text }) => <div className="instruction" key={title}><Icon size={22} /><div><h3>{title}</h3><p>{text}</p></div></div>)}<div className="simulation-notice"><Info size={18} /><span>Οι ειδοποιήσεις του πρωτοτύπου είναι αποκλειστικά εικονικές. Δεν συνδέεται με υπηρεσίες έκτακτης ανάγκης.</span></div></div> : <div className="instructions"><div className="instruction"><Radio size={22} /><div><h3>Εικονικός αισθητήρας στις Μουρνιές</h3><p>Οι μετρήσεις θερμοκρασίας, υγρασίας και καπνού είναι προσομοιωμένες. Δεν λαμβάνονται δεδομένα από πραγματικούς αισθητήρες.</p></div></div><div className="instruction"><TriangleAlert size={22} /><div><h3>Δεν είναι υπηρεσία έκτακτης ανάγκης</h3><p>Η ένδειξη αισθητήρα δεν αποτελεί επιβεβαιωμένη πυρκαγιά. Ακόμη και το σενάριο επίσημης προειδοποίησης είναι φανταστικό και δεν εκδίδεται από αρχή.</p></div></div><div className="instruction"><Watch size={22} /><div><h3>Προσομοιωμένες συσκευές</h3><p>Το κινητό και το ρολόι μοιράζονται το ίδιο εικονικό σενάριο. Η κίνηση του ρολογιού αναπαριστά τη δόνηση μιας ειδοποίησης.</p></div></div></div>}
      <Button variant="outline" className="w-full mt-6" onClick={() => setPanel(null)}><X />Κλείσιμο</Button>
    </SheetContent></Sheet>
  </>;
}
