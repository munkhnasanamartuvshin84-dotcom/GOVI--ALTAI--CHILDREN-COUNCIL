# Говь-Алтай аймгийн Хүүхдийн зөвлөл — вэбсайт

React + TypeScript + Tailwind CSS + Lucide + Supabase.

## 1. Ажиллуулах
```bash
npm install
cp .env.example .env      # Supabase URL ба anon түлхүүрээ бөглөнө
npm run dev               # http://localhost:5173
npm run build             # dist/ хавтас үүснэ
```

## 2. Supabase тохируулах
1. https://supabase.com дээр шинэ төсөл үүсгэнэ.
2. **SQL Editor** → `supabase/schema.sql` файлын бүх агуулгыг ажиллуулна (хүснэгт, RLS бодлого, storage bucket үүснэ).
3. **Settings → API** хэсгээс `Project URL` болон `anon public` түлхүүрийг `.env` рүү хуулна.
   `service_role` түлхүүрийг ХЭЗЭЭ Ч frontend/`.env`-д бүү тавь.
4. **Authentication → Users → Add user** — админы имэйл, нууц үг үүсгэнэ.
   (Authentication → Providers → Email дээр "Allow new users to sign up"-ийг унтраавал аюулгүй.)
5. SQL Editor дээр админ эрх олгоно:
   ```sql
   insert into public.admin_users (user_id)
   select id from auth.users where email = 'ТАНЫ_АДМИН_ИМЭЙЛ';
   ```
6. `/admin` хаягаар нэвтэрнэ.

## 3. Аюулгүй байдал
- `members` хүснэгтэд нийтээс зөвхөн **INSERT** (status='pending') зөвшөөрөгдөнө; унших/засах/устгахыг зөвхөн `admin_users`-д байгаа хэрэглэгч хийнэ (RLS).
- Профайл зураг **хувийн** bucket-д хадгалагдаж, админ түр хугацаатай signed URL-аар үзнэ.
- Нийтийн статистик `public_stats()` функцээр зөвхөн тоо буцаана. Өргөдлийн төлөвийг лавлах код + утасны дугаараар `check_registration()` шалгана.
- CSV экспорт нь Excel томьёоны халдлагаас (formula injection) хамгаалсан.

## 4. Агуулга оруулах
- Админ самбараас мэдээ, арга хэмжээ, төсөл, зураг, удирдлага/гишүүдийг нэмж, засаж, устгана.
- Утас, хаяг, имэйл, сошиал холбоос: `src/lib/site.ts`.
- Ерөнхий танилцуулга, зорилго, бүтцийн текст: `src/lib/content.ts` (албан ёсны мэдээллээр солино).
- Нүүр хуудасны hero-д Говь-Алтайн бодит гэрэл зургийг `public/images/hero.jpg` нэрээр хийвэл автоматаар харагдана.

## 5. Deploy
**Vercel / Netlify / Cloudflare Pages:** repo-г холбож, Build: `npm run build`, Output: `dist`.
Environment variables хэсэгт `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` нэмнэ.
SPA routing-д зориулсан `vercel.json`, `public/_redirects` бэлэн.
Deploy хийсний дараа Supabase → Authentication → URL Configuration дээр сайтын хаягаа нэмнэ.
