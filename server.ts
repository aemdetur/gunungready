import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

function createGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build'
      }
    }
  });
}

const ADMIN_AI_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    reply: {
      type: Type.STRING,
      description:
        'Penjelasan singkat, ramah, dan jelas dalam bahasa Indonesia (atau sesuai bahasa admin) mengenai rencana pengaturan, penambahan, atau pengurangan fitur.'
    },
    summaryTitle: {
      type: Type.STRING,
      description: 'Judul singkat 3-8 kata untuk rencana aksi yang diusulkan.'
    },
    actions: {
      type: Type.ARRAY,
      description: 'Daftar aksi terstruktur yang siap diterapkan di aplikasi oleh admin.',
      items: {
        type: Type.OBJECT,
        properties: {
          type: {
            type: Type.STRING,
            description:
              'Jenis aksi: "toggle_core_feature" | "add_custom_feature" | "remove_custom_feature" | "update_logo_config" | "update_social_config" | "update_site_announcement" | "select_theme_preset" | "create_blog_post" | "add_eshop_product"'
          },
          description: {
            type: Type.STRING,
            description: 'Ringkasan 1 kalimat untuk ditampilkan di kartu pratinjau aksi.'
          },
          featureKey: {
            type: Type.STRING,
            description:
              'Untuk toggle_core_feature: salah satu dari "tektok", "audit", "gear", "logistics", "planner", "emergency", "blog", "eshop", "visitor", "ticker", "footerSocials", "footerVisitorCounter".'
          },
          enabled: {
            type: Type.BOOLEAN,
            description: 'Status aktif (true) atau nonaktif/sembunyikan (false).'
          },
          customFeatureIdOrName: {
            type: Type.STRING,
            description: 'Untuk remove_custom_feature: ID atau nama menu fitur kustom yang akan dihapus.'
          },
          presetId: {
            type: Type.STRING,
            description:
              'Untuk select_theme_preset: salah satu dari "alpine-emerald", "volcanic-magma", "midnight-glacier", "golden-savana", "cyber-trail", "nordic-slate", "blue-fire-ijen".'
          },
          announcementText: {
            type: Type.STRING,
            description: 'Untuk update_site_announcement: teks pengumuman di banner atas.'
          },
          announcementTone: {
            type: Type.STRING,
            description: 'Untuk update_site_announcement: "emerald" | "amber" | "rose" | "sky".'
          },
          logoPatch: {
            type: Type.OBJECT,
            description: 'Untuk update_logo_config: properti logo yang diubah.',
            properties: {
              brandPrimary: { type: Type.STRING },
              brandSecondary: { type: Type.STRING },
              taglineText: { type: Type.STRING },
              effect: {
                type: Type.STRING,
                description:
                  '"none" | "ambient-glow" | "shimmer-sweep" | "float-gentle" | "pulse-aura" | "3d-elevation" | "hover-lift"'
              },
              effectColor: { type: Type.STRING, description: 'Kode warna hex misal #10b981' },
              effectIntensity: { type: Type.STRING, description: '"soft" | "medium" | "strong"' },
              safeMode: {
                type: Type.STRING,
                description:
                  '"adaptive-auto" | "safe-plate-light" | "safe-plate-dark" | "glass-universal" | "contrast-halo" | "none"'
              },
              autoSafeTextColor: { type: Type.BOOLEAN },
              textStrokeEnabled: { type: Type.BOOLEAN },
              showBrandText: { type: Type.BOOLEAN },
              showTagline: { type: Type.BOOLEAN },
              logoScale: { type: Type.NUMBER, description: '0.75 sampai 1.35' }
            }
          },
          socialPatch: {
            type: Type.OBJECT,
            description: 'Untuk update_social_config: ubah judul sosmed atau aktif/ubah salah satu platform.',
            properties: {
              sectionTitle: { type: Type.STRING },
              sectionSubtitle: { type: Type.STRING },
              platform: {
                type: Type.STRING,
                description:
                  '"instagram" | "facebook" | "tiktok" | "x" | "youtube" | "threads" | "whatsapp" | "telegram" | "website"'
              },
              label: { type: Type.STRING },
              handle: { type: Type.STRING },
              url: { type: Type.STRING },
              enabled: { type: Type.BOOLEAN }
            }
          },
          customFeature: {
            type: Type.OBJECT,
            description: 'Untuk add_custom_feature: definisi modul fitur baru yang akan langsung tampil di Navbar & Footer.',
            properties: {
              menuTitle: {
                type: Type.STRING,
                description: 'Nama menu ringkas 1-3 kata di Navbar (maks 22 karakter).'
              },
              badge: {
                type: Type.STRING,
                description: 'Lencana singkat opsional (maks 10 karakter), misal "Baru" atau "Tips".'
              },
              icon: {
                type: Type.STRING,
                description:
                  '"sparkles" | "compass" | "mountain" | "shield" | "flame" | "camera" | "backpack" | "map" | "heart" | "book" | "calculator" | "bell"'
              },
              accentColor: {
                type: Type.STRING,
                description: '"emerald" | "amber" | "sky" | "purple" | "rose" | "teal"'
              },
              heroTitle: { type: Type.STRING, description: 'Judul halaman fitur baru.' },
              heroSubtitle: { type: Type.STRING, description: 'Deskripsi ringkas manfaat fitur.' },
              blocks: {
                type: Type.ARRAY,
                description: '2 sampai 4 blok konten interaktif (cards, checklist, steps, tips).',
                items: {
                  type: Type.OBJECT,
                  properties: {
                    type: {
                      type: Type.STRING,
                      description: '"cards" | "checklist" | "steps" | "tips"'
                    },
                    title: { type: Type.STRING },
                    items: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          title: { type: Type.STRING },
                          detail: { type: Type.STRING },
                          tag: { type: Type.STRING }
                        },
                        required: ['title', 'detail']
                      }
                    }
                  },
                  required: ['type', 'title', 'items']
                }
              }
            },
            required: ['menuTitle', 'icon', 'accentColor', 'heroTitle', 'heroSubtitle', 'blocks']
          },
          blogPost: {
            type: Type.OBJECT,
            description: 'Untuk create_blog_post: data artikel atau berita gunung baru yang akan langsung diterbitkan ke menu Blog.',
            properties: {
              title: { type: Type.STRING, description: 'Judul berita/artikel yang informatif & menarik.' },
              category: {
                type: Type.STRING,
                description: '"karhutla" | "mitos" | "fakta" | "sejarah" | "flora_fauna" | "tips"'
              },
              mountainId: {
                type: Type.STRING,
                description: 'ID gunung terkait dari currentState.availableMountains jika relevan (atau kosong).'
              },
              mountainName: {
                type: Type.STRING,
                description: 'Nama gunung & provinsi terkait jika relevan.'
              },
              summary: {
                type: Type.STRING,
                description: 'Ringkasan 1-2 kalimat padat (80-220 karakter).'
              },
              content: {
                type: Type.STRING,
                description:
                  'Isi lengkap berita/artikel format Markdown rapi (gunakan subjudul ###, pemisah ---, poin daftar bernomor/bullet, dan paragraf informatif).'
              },
              coverImage: {
                type: Type.STRING,
                description: 'Path lokal /images/mountains/<nama>.jpg atau URL gambar HTTPS valid.'
              },
              author: { type: Type.STRING, description: 'Nama penulis/redaksi, default "Tim Redaksi GunungReady".' },
              readTimeMinutes: { type: Type.NUMBER, description: 'Estimasi waktu baca 2-12 menit.' },
              tags: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '3 sampai 5 kata kunci artikel.'
              },
              isFeatured: { type: Type.BOOLEAN, description: 'Tandai sebagai berita utama (true/false).' }
            },
            required: ['title', 'category', 'summary', 'content']
          },
          eshopProduct: {
            type: Type.OBJECT,
            description: 'Untuk add_eshop_product: produk perlengkapan pendakian baru untuk ditambahkan ke menu eShop Gear.',
            properties: {
              name: { type: Type.STRING, description: 'Nama produk gear outdoor lengkap.' },
              brand: {
                type: Type.STRING,
                description: 'Merek produk (prioritaskan dari currentState.availableEshopBrands atau merek yang diminta admin).'
              },
              category: {
                type: Type.STRING,
                description:
                  'ID kategori eShop dari currentState.availableEshopCategories: "backpack" | "jacket" | "sepatu" | "tenda" | "tracking_pole" | "topi" | "accessories" atau ID baru jika diminta.'
              },
              categoryLabel: { type: Type.STRING, description: 'Label kategori jika membuat kategori baru.' },
              jacketType: {
                type: Type.STRING,
                description:
                  'Opsional jika category="jacket": "Waterproof Hardshell" | "Windproof Windbreaker" | "Down Jacket (Bulu Angsa)" | "Thermal Fleece" | "Softshell All-Weather"'
              },
              typeDetail: { type: Type.STRING, description: 'Tagline teknis ringkas 4-10 kata.' },
              price: { type: Type.NUMBER, description: 'Harga jual dalam Rupiah (angka bulat, misal 495000).' },
              originalPrice: { type: Type.NUMBER, description: 'Harga sebelum diskon dalam Rupiah (opsional).' },
              discountPercent: { type: Type.NUMBER, description: 'Persentase diskon 0-70 (opsional).' },
              rating: { type: Type.NUMBER, description: 'Rating produk 4.0 sampai 5.0.' },
              reviewsCount: { type: Type.NUMBER, description: 'Jumlah ulasan realistis, misal 150.' },
              image: { type: Type.STRING, description: 'URL gambar produk HTTPS valid.' },
              badge: { type: Type.STRING, description: 'Lencana singkat opsional misal "🔥 Produk Baru" atau "⭐ Best Value".' },
              description: { type: Type.STRING, description: 'Deskripsi lengkap manfaat & ketangguhan produk di gunung.' },
              specs: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '3 sampai 5 poin spesifikasi teknis produk.'
              },
              affiliateUrl: { type: Type.STRING, description: 'URL toko resmi/afiliasi https:// yang valid.' },
              storePlatform: {
                type: Type.STRING,
                description: '"Shopee Official" | "Tokopedia Official" | "Brand Official Store" | "Lazada Mall"'
              },
              inStock: { type: Type.BOOLEAN, description: 'Status stok tersedia (default true).' }
            },
            required: ['name', 'brand', 'category', 'typeDetail', 'price', 'description', 'specs', 'storePlatform']
          }
        },
        required: ['type', 'description']
      }
    }
  },
  required: ['reply', 'summaryTitle', 'actions']
};

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '2mb' }));

  // Health check
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', aiReady: Boolean(process.env.GEMINI_API_KEY?.trim()) });
  });

  // Server-side Admin AI Command Planner (Gemini 4 Hydrogen)
  app.post('/api/admin-ai/command', async (req: Request, res: Response) => {
    try {
      const prompt = typeof req.body?.prompt === 'string' ? req.body.prompt.trim() : '';
      const currentState = req.body?.currentState ?? {};

      if (!prompt || prompt.length < 2) {
        return res.status(400).json({ error: 'Instruksi perintah AI tidak boleh kosong.' });
      }
      if (prompt.length > 2000) {
        return res.status(400).json({ error: 'Instruksi terlalu panjang (maksimal 2000 karakter).' });
      }

      const ai = createGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error:
            'Kunci Gemini API belum aktif di server. Silakan periksa pengaturan API key pada panel Settings > Secrets.'
        });
      }

      const systemInstruction = `Kamu adalah Asisten AI Administrator untuk platform pendakian gunung Indonesia "GunungReady".
Tugasmu adalah menerjemahkan perintah bahasa alami dari Admin menjadi rencana aksi JSON yang dapat langsung dieksekusi untuk:
1. PENGURANGAN / PENONAKTIFAN atau PENGAKTIFAN FITUR UTAMA (action type: "toggle_core_feature")
   Daftar featureKey yang valid:
   - "tektok": Menu Gunung Tektok (1-Day Hike)
   - "audit": Menu Cek Kesiapan (Audit Fisik & Gear)
   - "gear": Menu Ransel & Beban (Kalkulator Carrier)
   - "logistics": Menu Logistik & Air
   - "planner": Menu Rencana Tim
   - "emergency": Menu SOP Darurat & SAR
   - "blog": Menu Blog & Berita Gunung
   - "eshop": Menu eShop Gear (Afiliasi)
   - "visitor": Menu Visitor (Rating, Kritik & Saran)
   - "ticker": Running Text Info Kondisi Gunung di Header
   - "footerSocials": Blok Sosial Media di Footer
   - "footerVisitorCounter": Live Visitor Counter & IP di Footer
2. PENAMBAHAN FITUR BARU INTERAKTIF (action type: "add_custom_feature")
   Buat halaman fitur baru yang kaya, praktis, akurat untuk pendaki gunung Indonesia, berisi 2-3 blok interaktif (kombinasi "checklist", "cards", "steps", "tips") dengan konten konkret dan bermanfaat (bukan placeholder).
3. PENGHAPUSAN FITUR TAMBAHAN (action type: "remove_custom_feature")
   Gunakan ID atau nama menu dari daftar customFeatures yang sedang aktif pada currentState.
4. PENGATURAN LOGO, EFEK & KEAMANAN WARNA (action type: "update_logo_config")
5. PENGATURAN AKUN SOSIAL MEDIA FOOTER (action type: "update_social_config")
6. PENGATURAN BANNER PENGUMUMAN ATAS WEBSITE (action type: "update_site_announcement")
7. PENGATURAN TEMA APLIKASI (action type: "select_theme_preset")
   Preset valid: "alpine-emerald", "volcanic-magma", "midnight-glacier", "golden-savana", "cyber-trail", "nordic-slate", "blue-fire-ijen".
8. PEMBUATAN & PUBLIKASI POSTING BERITA / ARTIKEL BLOG (action type: "create_blog_post")
   Buat posting berita atau artikel pendakian berkualitas tinggi berbahasa Indonesia (format Markdown lengkap: subjudul ###, pemisah ---, poin bernomor/bullet, fakta lapangan akurat).
   - Pilih category yang paling tepat dari: "karhutla", "mitos", "fakta", "sejarah", "flora_fauna", "tips".
   - Jika membahas gunung tertentu, isi mountainId dari currentState.availableMountains.
   - Jika admin tidak memberikan link coverImage, pilih gambar gunung lokal seperti "/images/mountains/rinjani.jpg", "/images/mountains/semeru.jpg", "/images/mountains/bromo.jpg", "/images/mountains/merbabu.jpg", "/images/mountains/lawu.jpg", "/images/mountains/arjuno.jpg", "/images/mountains/prau.jpg", atau kosongkan agar sistem memilih foto terverifikasi otomatis.
   - Pastikan coreFeatures.blog tetap aktif jika admin meminta mempublikasikan berita baru.
9. PENAMBAHAN PRODUK OUTDOOR KE ESHOP (action type: "add_eshop_product")
   Buat entri produk perlengkapan gunung yang realistis dan siap tampil di eShop Gear:
   - Gunakan harga Rupiah wajar (misal 65000 - 4500000). Jika ada originalPrice, pastikan originalPrice > price dan hitung discountPercent dengan tepat.
   - Pilih category yang sesuai dari currentState.availableEshopCategories (atau isi categoryLabel jika admin meminta kategori baru).
   - Untuk jaket (category="jacket"), isi jacketType dengan salah satu nilai valid.
   - Gunakan URL resmi https:// untuk affiliateUrl (misal https://shopee.co.id/areioutdoorgear.id, https://shopee.co.id/eigeradventureofficial, https://shopee.co.id/consinaofficial, https://shopee.co.id/naturehikeofficial, atau URL toko yang diberikan admin).
   - Untuk image, jangan mengarang URL acak — gunakan URL gambar yang diberikan admin jika ada, atau kosongkan agar aplikasi memakai foto katalog terverifikasi sesuai kategorinya.

Aturan penting:
- Jawab selalu dalam Bahasa Indonesia yang ringkas, jelas, dan profesional.
- Hanya buat aksi yang benar-benar diminta admin. Jika admin hanya bertanya/konsultasi tanpa meminta perubahan, kembalikan actions: [] dan berikan saran konkret di field reply.
- Jangan membuat tautan berbahaya. Gunakan URL https:// yang valid jika mengisi socialPatch.url atau eshopProduct.affiliateUrl.
- Jika admin meminta "aktifkan semua fitur" atau "tampilkan semua menu", hasilkan toggle_core_feature enabled: true untuk fitur yang saat ini nonaktif.`;

      const userContent = `STATUS APLIKASI SAAT INI (JSON):
${JSON.stringify(currentState, null, 2)}

PERINTAH ADMIN:
${prompt}`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: userContent,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: ADMIN_AI_RESPONSE_SCHEMA
        }
      });

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        return res.status(502).json({ error: 'Model AI tidak mengembalikan respons. Silakan coba lagi.' });
      }

      let parsed: unknown;
      try {
        parsed = JSON.parse(rawText);
      } catch {
        return res.status(502).json({ error: 'Format respons AI tidak valid. Silakan coba ulangi perintah.' });
      }

      return res.json({ result: parsed });
    } catch (err: unknown) {
      const errorObj = err as { status?: number; message?: string };
      const status = typeof errorObj?.status === 'number' && errorObj.status >= 400 ? errorObj.status : 500;
      const msg = errorObj?.message || 'Terjadi kesalahan saat menghubungi layanan AI.';

      if (status === 403 || /API_KEY_INVALID|PERMISSION_DENIED/i.test(msg)) {
        return res.status(status).json({
          error:
            'Akses Gemini API ditolak atau API key belum valid. Silakan periksa API key pada panel Settings > Secrets.'
        });
      }
      if (status === 429 || /RESOURCE_EXHAUSTED/i.test(msg)) {
        return res.status(429).json({
          error:
            'Kuota permintaan Gemini API sementara penuh. Coba beberapa saat lagi atau periksa kuota di Settings > Secrets.'
        });
      }
      return res.status(status).json({ error: msg });
    }
  });

  // Catch unmatched /api/* endpoints cleanly with JSON 404
  app.all('/api/*', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'Endpoint API tidak ditemukan.' });
  });

  if (isProduction) {
    const distDir = path.resolve(__dirname, 'dist');
    // Hashed Vite chunks: aggressive immutable cache
    app.use(
      '/assets',
      express.static(path.join(distDir, 'assets'), {
        maxAge: '1y',
        immutable: true
      })
    );
    // Static public images & audio: 7-day browser cache
    app.use(
      '/images',
      express.static(path.join(distDir, 'images'), {
        maxAge: '7d'
      })
    );
    app.use(
      '/audio',
      express.static(path.join(distDir, 'audio'), {
        maxAge: '7d'
      })
    );
    app.use(express.static(distDir, { maxAge: '1h' }));
    app.get('*', (_req: Request, res: Response) => {
      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
