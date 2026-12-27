import { useMemo, useState } from 'react'
import { Activity, AlertTriangle, ScanSearch, Upload, Waves } from 'lucide-react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { analyzeImage } from './api'
import type { AnalysisResult } from './types'

const views = [
  ['original', 'Image originale'], ['preprocessed', 'Prétraitement'],
  ['mask', 'Masque candidat'], ['overlay', 'Contours détectés'],
] as const

export default function App() {
  const [file, setFile] = useState<File | null>(null)
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function run() {
    if (!file) return
    setLoading(true); setError(''); setResult(null)
    try { setResult(await analyzeImage(file)) }
    catch (e) { setError(e instanceof Error ? e.message : 'Erreur inconnue') }
    finally { setLoading(false) }
  }

  const chartData = useMemo(() => result
    ? Object.entries(result.features).map(([name, value]) => ({ name: name.replaceAll('_', ' '), value: Number(value.toFixed(4)) }))
    : [], [result])

  return <div className="layout">
    <aside className="sidebar">
      <div className="brand"><div className="brand-icon"><Waves /></div><div><b>TactilePath</b><small>COMPUTER VISION LAB</small></div></div>
      <p className="nav-label">ESPACE DE TRAVAIL</p>
      <div className="nav active"><ScanSearch size={18}/> Analyse d'image</div>
      <div className="nav"><Activity size={18}/> Résultats</div>
      <div className="side-foot"><i/> Prototype local <small>v0.1</small></div>
    </aside>
    <main className="main">
      <header className="topbar"><span>Projet 7 / Traitement d'image</span><span className="pill">MVP académique</span></header>
      <div className="content">
        <div className="eyebrow">ACCESSIBILITÉ · COMPUTER VISION</div>
        <h1>Détection des surfaces<br/><em>podotactiles</em></h1>
        <p className="intro">Analysez les textures du sol, segmentez les régions candidates et explorez la continuité des chemins de guidage.</p>

        <section className="panel">
          <div className="panel-head"><div><h2>Nouvelle analyse</h2><p>Importez une photographie du sol pour lancer le pipeline.</p></div><ScanSearch/></div>
          <label className="drop">
            <input type="file" accept="image/png,image/jpeg,image/webp" onChange={e => {setFile(e.target.files?.[0] ?? null);setResult(null);setError('')}}/>
            <Upload size={25}/><b>{file ? file.name : 'Cliquez pour sélectionner une image'}</b>
            <span>PNG, JPG ou WEBP · 12 Mo maximum</span>
          </label>
          <div className="actions"><span>{file ? `${(file.size/1048576).toFixed(2)} Mo sélectionné` : 'Aucune image sélectionnée'}</span><button disabled={!file || loading} onClick={run}>{loading ? 'Analyse…' : 'Lancer l’analyse'} <ScanSearch size={16}/></button></div>
          {error && <div className="error"><AlertTriangle size={17}/>{error}</div>}
        </section>

        {result && <>
          <div className="result-head"><div><div className="eyebrow">SORTIE DU PIPELINE</div><h2>Résultats de l'analyse</h2></div><span className="pill">{result.width} × {result.height} px</span></div>
          <div className="image-grid">{views.map(([key, label], i) => <article className="image-card" key={key}>
            <div><b>{label}</b><small>ÉTAPE {String(i+1).padStart(2,'0')}</small></div>
            <img src={`data:image/png;base64,${result.images[key]}`} alt={label}/>
          </article>)}</div>
          <div className="metrics">
            <div><span>Régions candidates</span><b>{result.regions.length}</b><small>Composantes connexes</small></div>
            <div><span>Descripteurs texture</span><b>{Object.keys(result.features).length}</b><small>Haralick / GLCM</small></div>
            <div><span>Zones peu occupées</span><b>{result.continuity.low_occupancy_bands.length}</b><small>Bandes analysées</small></div>
          </div>
          <section className="panel"><h2>Caractéristiques de texture</h2><p>Descripteurs Haralick calculés sur l'image entière.</p>
            <div className="chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={chartData} margin={{top:10,right:10,left:0,bottom:65}}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#29384d"/><XAxis dataKey="name" angle={-35} textAnchor="end" interval={0} tick={{fill:'#9aabc0',fontSize:10}}/><YAxis tick={{fill:'#9aabc0',fontSize:10}}/><Tooltip contentStyle={{background:'#111d2e',border:'1px solid #304158'}}/><Bar dataKey="value" fill="#59cba7" radius={[4,4,0,0]}/></BarChart></ResponsiveContainer></div>
          </section>
          <section className="panel"><h2>Régions candidates</h2>
            {result.regions.length ? <div className="table-wrap"><table><thead><tr><th>#</th><th>Position</th><th>Dimensions</th><th>Surface (px)</th></tr></thead><tbody>{result.regions.slice(0,12).map((r,i)=><tr key={`${r.x}-${r.y}-${i}`}><td>{i+1}</td><td>{r.x}, {r.y}</td><td>{r.width} × {r.height}</td><td>{r.area_pixels.toLocaleString('fr-FR')}</td></tr>)}</tbody></table></div> : <p className="muted">Aucune région candidate au-dessus du seuil minimal.</p>}
          </section>
          <section className="panel"><h2>Continuité — indicateur exploratoire</h2><div className="occupancy">{result.continuity.band_occupancy.map((v,i)=><div key={i} title={`Bande ${i+1}: ${v}`} className={result.continuity.low_occupancy_bands.includes(i)?'low':''} style={{height:`${Math.max(8,v*100)}%`}}/>)}</div><p className="muted">{result.continuity.interpretation}</p></section>
          <div className="notice"><AlertTriangle/><div><b>Limites méthodologiques</b><ul>{result.method_notes.map(note=><li key={note}>{note}</li>)}</ul><p>Les résultats sont exploratoires et ne constituent pas encore une classification validée.</p></div></div>
        </>}
        {!result && !loading && <div className="empty"><ScanSearch size={28}/><b>Prêt à analyser</b><span>Les résultats apparaîtront ici après l'importation d'une image.</span></div>}
        <footer>TACTILE PATH DETECTION · PROJET ACADÉMIQUE DE TRAITEMENT D'IMAGE</footer>
      </div>
    </main>
  </div>
}
