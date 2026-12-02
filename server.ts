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
              'Jenis aksi: "toggle_core_feature" | "add_custom_feature" | "remove_custom_feature" | "update_logo_config" | "update_social_config" | "update_site_announcement" | "select_theme_preset"'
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

Aturan penting:
- Jawab selalu dalam Bahasa Indonesia yang ringkas, jelas, dan profesional.
- Hanya buat aksi yang benar-benar diminta admin. Jika admin hanya bertanya/konsultasi tanpa meminta perubahan, kembalikan actions: [] dan berikan saran konkret di field reply.
- Jangan membuat tautan berbahaya. Gunakan URL https:// yang valid jika mengisi socialPatch.url.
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
