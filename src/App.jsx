import { useState, useEffect } from 'react'
import './App.css'

const countries = [
  { code: 'BR', name: 'Brasil', flag: '🇧🇷' },
  { code: 'US', name: 'Estados Unidos', flag: '🇺🇸' },
  { code: 'PT', name: 'Portugal', flag: '🇵🇹' },
  { code: 'AR', name: 'Argentina', flag: '🇦🇷' },
  { code: 'DE', name: 'Alemanha', flag: '🇩🇪' },
  { code: 'FR', name: 'França', flag: '🇫🇷' },
  { code: 'ES', name: 'Espanha', flag: '🇪🇸' },
  { code: 'IT', name: 'Itália', flag: '🇮🇹' },
  { code: 'JP', name: 'Japão', flag: '🇯🇵' },
  { code: 'GB', name: 'Reino Unido', flag: '🇬🇧' },
  { code: 'CA', name: 'Canadá', flag: '🇨🇦' },
  { code: 'MX', name: 'México', flag: '🇲🇽' },
  { code: 'CL', name: 'Chile', flag: '🇨🇱' },
  { code: 'CO', name: 'Colômbia', flag: '🇨🇴' },
  { code: 'AU', name: 'Austrália', flag: '🇦🇺' },
]

const dayNames = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado']
const monthNames = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']

function App() {
  const currentYear = new Date().getFullYear()
  const yearOptions = []
  for (let y = currentYear - 2; y <= currentYear + 2; y++) {
    yearOptions.push(y)
  }

  const [country, setCountry] = useState('BR')
  const [year, setYear] = useState(currentYear)
  const [holidays, setHolidays] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchHolidays = async () => {
    setLoading(true)
    setError(null)
    setHolidays(null)

    try {
      const response = await fetch(`https://date.nager.at/api/v3/publicholidays/${year}/${country}`)
      if (!response.ok) throw new Error('Erro ao buscar feriados')
      const data = await response.json()
      setHolidays(data)
    } catch (err) {
      setError('❌ Erro ao buscar feriados. Tente novamente.')
      console.error('Erro na API:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchHolidays()
  }, [])

  const isSameDay = (d1, d2) => {
    return d1.getDate() === d2.getDate() && d1.getMonth() === d2.getMonth() && d1.getFullYear() === d2.getFullYear()
  }

  const getTypeLabel = (types) => {
    if (!types || types.length === 0) return ''
    const map = {
      Public: '🏛️ Nacional',
      Bank: '🏦 Bancário',
      School: '🎒 Escolar',
      Optional: '📌 Opcional',
      Authorities: '⚖️ Governo',
      Observance: '👁️ Observância',
    }
    return types.map((t) => map[t] || t).join(', ')
  }

  const groupHolidaysByMonth = (holidayArray) => {
    const grouped = {}
    holidayArray.forEach((h) => {
      const date = new Date(h.date + 'T00:00:00')
      const month = date.getMonth()
      if (!grouped[month]) grouped[month] = []
      grouped[month].push({ ...h, dateObj: date })
    })
    return grouped
  }

  const getStatsData = (holidayArray) => {
    const dayCounts = new Array(7).fill(0)
    holidayArray.forEach((h) => {
      const date = new Date(h.date + 'T00:00:00')
      dayCounts[date.getDay()]++
    })
    return dayCounts
  }

  const countryInfo = countries.find((c) => c.code === country)
  const grouped = holidays ? groupHolidaysByMonth(holidays) : {}
  const stats = holidays ? getStatsData(holidays) : []
  const maxCount = Math.max(...stats, 1)

  return (
    <div className="container">
      <header className="header">
        <span className="header-icon">📅</span>
        <h1>Feriados do Mundo</h1>
        <p className="subtitle">Descubra os feriados de qualquer país</p>
      </header>

      <div className="filters">
        <div className="filter-group">
          <label htmlFor="country-select">País</label>
          <select id="country-select" value={country} onChange={(e) => setCountry(e.target.value)}>
            {countries.map((c) => (
              <option key={c.code} value={c.code}>
                {c.flag} {c.name}
              </option>
            ))}
          </select>
        </div>
        <div className="filter-group">
          <label htmlFor="year-select">Ano</label>
          <select id="year-select" value={year} onChange={(e) => setYear(Number(e.target.value))}>
            {yearOptions.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
        <button onClick={fetchHolidays}>Buscar</button>
      </div>

      <div className="results">
        {loading && <div className="loading-text">Buscando feriados...</div>}

        {error && <div className="error-text">{error}</div>}

        {!loading && !error && holidays && holidays.length === 0 && <div className="placeholder-text">Nenhum feriado encontrado para este país/ano.</div>}

        {!loading && !error && holidays && holidays.length > 0 && (
          <>
            <div className="results-header">
              <h2>
                {countryInfo.flag} Feriados de {countryInfo.name} — {year}
              </h2>
              <span className="holiday-count">{holidays.length} feriados</span>
            </div>

            <div className="months-grid">
              {Object.entries(grouped).map(([monthIndex, monthHolidays]) => (
                <div key={monthIndex} className="month-section">
                  <h3 className="month-title">{monthNames[monthIndex]}</h3>
                  <div className="holiday-list">
                    {monthHolidays.map((h) => {
                      const day = h.dateObj.getDate()
                      const dayName = dayNames[h.dateObj.getDay()]
                      const isToday = isSameDay(h.dateObj, new Date())
                      const typeLabel = getTypeLabel(h.types)

                      return (
                        <div key={h.date + h.localName} className={`holiday-card ${isToday ? 'today' : ''}`}>
                          <div className="holiday-date">
                            <span className="day-number">{day}</span>
                            <span className="day-name">{dayName}</span>
                          </div>
                          <div className="holiday-info">
                            <span className="holiday-name">{h.localName}</span>
                            <span className="holiday-name-intl">{h.name}</span>
                            {typeLabel && <span className="holiday-type">{typeLabel}</span>}
                          </div>
                          {isToday && <span className="today-badge">HOJE</span>}
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="stats">
              <h3>📊 Distribuição por dia da semana</h3>
              <div className="stats-bars">
                {stats.map((count, i) => (
                  <div key={i} className="stats-bar-item">
                    <span className="stats-day">{dayNames[i].slice(0, 3)}</span>
                    <div className="stats-bar-bg">
                      <div className="stats-bar" style={{ height: maxCount > 0 ? (count / maxCount) * 100 + '%' : '0%' }}></div>
                    </div>
                    <span className="stats-count">{count}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {!loading && !error && !holidays && <div className="placeholder-text">Selecione um país e ano para ver os feriados.</div>}
      </div>
    </div>
  )
}

export default App
