# Online-Speisekarte (No-Code Pflege)

**So pflegst du live Inhalte – ohne Programmieren:**

1. Öffne **public/menu.json** (GitHub → Datei → ✏️ Edit) und ändere Preise, Namen, Beschreibungen, Bildpfade.
2. Lade Fotos in **public/images/menu/** hoch (GitHub → Add file → Upload files).
3. Speichern/Committen. Vercel/Netlify baut neu und die Seite aktualisiert sich.

## Online stellen (Vercel)
1. GitHub-Repo erstellen und alle Inhalte dieses Ordners hochladen.
2. vercel.com → New Project → Repo auswählen → Deploy (Standard-Einstellungen).
3. URL bekommst du automatisch (z. B. https://speisekarte.vercel.app).

## Lokal starten (optional)
```bash
npm i
npm run dev
```
