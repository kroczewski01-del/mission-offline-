# Mission Offline

Responsywna strona landing page dla wakacyjnych warsztatów Mission Offline.

## Uruchomienie lokalne

Wymagany jest Node.js 20.9 lub nowszy.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Następnie otwórz `http://localhost:3000`.

## Formularz

Endpoint `/api/contact` obsługuje dwie metody:

1. **Resend** — ustaw `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` i opcjonalnie `CONTACT_TO_EMAIL`.
2. **Formspree** — ustaw pełny adres `FORMSPREE_ENDPOINT`.

Domyślny odbiorca to `biuro@akademiaprzygody.com`. Bez konfiguracji formularz pokazuje dane kontaktowe zamiast pozorować wysyłkę.

## Zdjęcie założyciela

Dodaj zdjęcie do `public/andrzej-kroczewski.jpg`, a następnie w `app/page.tsx` zamień `<FounderMedia />` na:

```tsx
<FounderMedia imageSrc="/andrzej-kroczewski.jpg" />
```

## Wdrożenie na Vercel

1. Umieść projekt w repozytorium GitHub, GitLab lub Bitbucket.
2. W Vercel wybierz **Add New → Project** i zaimportuj repozytorium.
3. Dodaj zmienne Resend albo Formspree w **Settings → Environment Variables**.
4. Wybierz **Deploy**.

Alternatywnie użyj Vercel CLI: `npx vercel`.

## Przed publikacją

- Podmień placeholder założyciela i ustal terminy warsztatów.
- Zweryfikuj `metadataBase` w `app/layout.tsx`.
- Wstaw zatwierdzoną politykę prywatności i regulamin.
- Zweryfikuj prawa do finalnych zdjęć. Wersja demonstracyjna korzysta ze zdjęć hostowanych przez Pexels.
