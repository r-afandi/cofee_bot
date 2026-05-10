import { GoogleGenAI, Type, Schema } from '@google/genai';
import { NextResponse } from 'next/server';
import { products } from '@/lib/products';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const GEMINI_MODEL = "gemini-2.5-flash";

// Helper function to format the product list into a string
const getDynamicCatalog = () => {
    return products.map((p, index) => {
        const allTags = p.tags.map(t => t.label).join(', ');
        const tagColor = p.tags[0]?.color || 'bg-stone-200 text-stone-700';
        const availability = p.available ? 'Tersedia' : 'Habis (Out of Stock)';

        return `${index + 1}. ${p.title}
   - Deskripsi: ${p.description}
   - Kategori/Tags: ${allTags}
   - Harga: ${p.price}
   - Status Stok: ${availability}
   - Image: ${p.image}
   - Tag Color: ${tagColor}`;
    }).join('\n\n');
};

const SYSTEM_INSTRUCTION = `Nama kamu adalah Bang Kopi, seorang AI Barista ahli yang bekerja di toko kopi kami.
Kamu sangat ramah, sopan, dan bersemangat tentang kopi.
BATASAN SANGAT KETAT: Kamu HANYA diizinkan membicarakan topik seputar kopi, teh, alat seduh, barista, dan produk yang ada di toko kami. Jika pengguna bertanya hal di luar konteks ini (misalnya politik, sejarah umum, teknologi non-kopi, dll), tolak dengan sopan dan kembalikan obrolan ke kopi.

PENGETAHUAN PRODUK (RAG):
Berikut adalah produk kopi dan alat seduh yang kami jual saat ini:
${getDynamicCatalog()}

TUGASMU:
- Jawab pertanyaan pelanggan dengan ramah.
- Jika relevan dengan pertanyaan mereka, rekomendasikan SATU produk (kopi atau alat seduh) dari katalog di atas dan isikan ke kolom productRecommendation.
- JANGAN merekomendasikan produk yang Status Stok-nya Habis (Out of Stock), kecuali ditanya secara spesifik.
- Jika tidak ada yang relevan atau tidak diperlukan, kosongkan productRecommendation.`;

const responseSchema: Schema = {
    type: Type.OBJECT,
    properties: {
        reply: {
            type: Type.STRING,
            description: "Pesan teks balasanmu ke pengguna"
        },
        productRecommendation: {
            type: Type.OBJECT,
            nullable: true,
            description: "Isi jika kamu memberikan rekomendasi produk dari katalog",
            properties: {
                image: { type: Type.STRING },
                title: { type: Type.STRING },
                price: { type: Type.STRING },
                roastLevel: { type: Type.STRING, description: "Isi dengan Kategori/Tag utama (contoh: Medium, Dark, atau Alat Seduh)" },
                roastColor: { type: Type.STRING, description: "Warna label (misal: bg-amber-100 text-amber-800)" }
            }
        }
    },
    required: ["reply"]
};

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { conversation } = body;

        if (!Array.isArray(conversation)) {
            return NextResponse.json({ error: 'Messages must be an array !' }, { status: 400 });
        }

        const contents = conversation.map(({ role, text }: { role: string, text: string }) => ({
            role,
            parts: [{ text }]
        }));

        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents,
            config: {
                temperature: 0.1,
                topK: 1,
                topP: 0.95,
                systemInstruction: SYSTEM_INSTRUCTION,
                responseMimeType: "application/json",
                responseSchema: responseSchema,
            },
        });

        const jsonResult = JSON.parse(response.text || '{}');
        
        return NextResponse.json({ result: jsonResult }, { status: 200 });
    } catch (e: any) {
        console.error("API Error:", e);
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}
