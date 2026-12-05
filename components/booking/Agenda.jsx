import { useEffect } from 'react'
import css from './booking.module.css'

const CALENDRIER = 'rpamcontact'
// Même agenda, sur sa propre page : secours si l'intégration est bloquée.
const ADRESSE_DIRECTE = 'https://cal.eu/rpamcontact'

/** Agenda Cal.com intégré à la page. */
export default function Agenda() {
  useEffect(() => {
    ;(function (C, A, L) {
      let p = function (a, ar) {
        a.q.push(ar)
      }
      let d = C.document
      C.Cal =
        C.Cal ||
        function () {
          let cal = C.Cal
          let ar = arguments
          if (!cal.loaded) {
            cal.ns = {}
            cal.q = cal.q || []
            d.head.appendChild(d.createElement('script')).src = A
            cal.loaded = true
          }
          if (ar[0] === L) {
            const api = function () {
              p(api, arguments)
            }
            const namespace = ar[1]
            api.q = api.q || []
            typeof namespace === 'string'
              ? (cal.ns[namespace] = api) && p(api, ar)
              : p(cal, ar)
            return
          }
          p(cal, ar)
        }
    })(window, 'https://app.cal.eu/embed/embed.js', 'init')

    window.Cal('init', { origin: 'https://app.cal.eu' })

    window.Cal('inline', {
      elementOrSelector: '#cal-booking-container',
      calLink: CALENDRIER,
      config: {
        layout: 'month_view',
        theme: 'light',
      },
    })

    window.Cal('ui', {
      theme: 'light',
      styles: {
        branding: {
          brandColor: '#005153',
        },
      },
      hideEventTypeDetails: false,
      layout: 'month_view',
    })
  }, [])

  return (
    <>
      <div id="cal-booking-container" className={css.calendrier} />
      <p className={css.secours}>
        Le calendrier ne s’affiche pas ?{' '}
        <a href={ADRESSE_DIRECTE} target="_blank" rel="noopener noreferrer">Ouvrir l’agenda dans un nouvel onglet</a>
      </p>
    </>
  )
}
