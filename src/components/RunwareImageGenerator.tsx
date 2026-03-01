import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Download, Image, Loader2, AlertCircle, CheckCircle, Copy } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

interface GeneratedImage {
  imageURL: string;
  positivePrompt: string;
  seed: number;
  NSFWContent: boolean;
  altText: string;
  category: string;
}

interface ImagePrompt {
  category: string;
  prompt: string;
  altText: string;
}

const RunwareImageGenerator: React.FC = () => {
  const [apiKey, setApiKey] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [currentPrompt, setCurrentPrompt] = useState('');
  const { toast } = useToast();

  const imagePrompts: ImagePrompt[] = [
    // Delivery (3 imagens)
    {
      category: "Delivery",
      prompt: "Professional delivery person smiling while holding pizza boxes, modern smartphone showing food delivery app interface, vibrant colors, high quality, realistic, modern urban setting, satisfied customer receiving order",
      altText: "Delivery com cardápio online, entrega rápida e clientes satisfeitos – 2025"
    },
    {
      category: "Delivery", 
      prompt: "Food delivery motorcycle with thermal bags, modern delivery app on smartphone screen, fast food orders being prepared in restaurant kitchen, professional lighting, vibrant colors",
      altText: "Sistema de delivery próprio com pedidos online – 2025"
    },
    {
      category: "Delivery",
      prompt: "Happy family receiving food delivery at home, delivery person with professional uniform, smartphone showing delivery tracking, modern home entrance, satisfied customers",
      altText: "Entrega de comida rápida com rastreamento online – 2025"
    },
    
    // Restaurantes (3 imagens)
    {
      category: "Restaurantes",
      prompt: "Professional chef in modern restaurant kitchen preparing gourmet dishes, beautiful plated food, elegant restaurant interior with happy diners, warm lighting, sophisticated atmosphere",
      altText: "Prato pronto em restaurante moderno, reforçando identidade online – 2025"
    },
    {
      category: "Restaurantes",
      prompt: "Modern restaurant dining room with customers enjoying meals, elegant table settings, professional waitstaff, warm ambient lighting, contemporary interior design",
      altText: "Restaurante moderno com clientes satisfeitos e ambiente acolhedor – 2025"
    },
    {
      category: "Restaurantes", 
      prompt: "Chef plating gourmet dish with artistic presentation, professional restaurant kitchen, beautiful food photography lighting, high-end culinary artistry",
      altText: "Chef preparando pratos gourmet em restaurante profissional – 2025"
    },
    
    // Petshop (3 imagens)
    {
      category: "Petshop",
      prompt: "Happy dogs and cats in modern pet grooming salon, professional pet groomer working, clean bright environment, pet care products displayed, welcoming atmosphere",
      altText: "Petshop com animais felizes e produtos de cuidado – 2025"
    },
    {
      category: "Petshop",
      prompt: "Professional pet grooming session with happy dog being bathed, modern pet salon equipment, bright clean environment, professional pet care specialist, pet care products",
      altText: "Tosa profissional em petshop moderno com cuidado especializado – 2025"
    },
    {
      category: "Petshop",
      prompt: "Pet adoption center with happy puppies and kittens, families looking at pets, modern pet store interior, pet supplies and toys, heartwarming adoption scene",
      altText: "Centro de adoção em petshop com animais felizes para adoção – 2025"
    },
    
    // Negócios Locais (3 imagens)
    {
      category: "Negócios Locais",
      prompt: "Small business owners in modern office planning digital marketing strategy, laptops showing growth charts, professional meeting room, confident entrepreneurs, technology and success",
      altText: "Pequeno negócio local crescendo com marketing digital – 2025"
    },
    {
      category: "Negócios Locais",
      prompt: "Local business meeting with entrepreneurs discussing digital identity, modern office with computers showing websites, professional atmosphere, business growth charts on wall",
      altText: "Empresários locais fortalecendo identidade digital – 2025"
    },
    {
      category: "Negócios Locais",
      prompt: "Successful small business team celebrating digital marketing results, modern office environment, laptops showing analytics dashboards, professional business people, growth and success",
      altText: "Equipe de negócio local celebrando resultados do marketing digital – 2025"
    }
  ];

  const generateImages = async () => {
    if (!apiKey.trim()) {
      toast({
        title: "API Key Required",
        description: "Please enter your Runware API key to generate images.",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);
    setGeneratedImages([]);

    try {
      const API_ENDPOINT = "https://api.runware.ai/v1";
      
      for (const promptData of imagePrompts) {
        setCurrentPrompt(`Gerando: ${promptData.category} - ${promptData.altText}`);
        
        const requestBody = [
          {
            taskType: "authentication",
            apiKey: apiKey
          },
          {
            taskType: "imageInference",
            taskUUID: crypto.randomUUID(),
            positivePrompt: promptData.prompt,
            width: 1024,
            height: 768,
            model: "runware:100@1",
            numberResults: 1,
            outputFormat: "WEBP",
            CFGScale: 1,
            scheduler: "FlowMatchEulerDiscreteScheduler",
            strength: 0.8
          }
        ];

        const response = await fetch(API_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        
        if (result.error || result.errors) {
          throw new Error(result.errorMessage || result.errors?.[0]?.message || "Generation failed");
        }

        const imageData = result.data?.find((item: any) => item.taskType === "imageInference");
        
        if (imageData?.imageURL) {
          setGeneratedImages(prev => [...prev, {
            ...imageData,
            altText: promptData.altText,
            category: promptData.category
          }]);
        }

        // Small delay between requests
        await new Promise(resolve => setTimeout(resolve, 1000));
      }

      toast({
        title: "Success!",
        description: `Generated ${imagePrompts.length} images successfully.`,
      });

    } catch (error) {
      console.error('Error generating images:', error);
      toast({
        title: "Generation Failed",
        description: error instanceof Error ? error.message : "Failed to generate images. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
      setCurrentPrompt('');
    }
  };

  const downloadImage = async (imageUrl: string, filename: string) => {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      toast({
        title: "Download Failed",
        description: "Failed to download image. Please try again.",
        variant: "destructive",
      });
    }
  };

  const copyAltText = (altText: string) => {
    navigator.clipboard.writeText(altText);
    toast({
      title: "Copied!",
      description: "Alt text copied to clipboard.",
    });
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Image className="w-6 h-6" />
            Gerador de Imagens para Blog IAC Marketing
          </CardTitle>
          <p className="text-gray-600">
            Para usar este gerador, você precisa de uma API key do Runware. 
            <a href="https://runware.ai/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline ml-1">
              Acesse runware.ai
            </a> para obter sua chave gratuita.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label htmlFor="apikey" className="block text-sm font-medium mb-2">
              Runware API Key
            </label>
            <Input
              id="apikey"
              type="password"
              placeholder="Digite sua API key do Runware"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              disabled={isGenerating}
            />
          </div>
          
          <Button 
            onClick={generateImages}
            disabled={isGenerating || !apiKey.trim()}
            className="w-full"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Gerando Imagens...
              </>
            ) : (
              <>
                <Image className="w-4 h-4 mr-2" />
                Gerar 12 Imagens Otimizadas
              </>
            )}
          </Button>
          
          {isGenerating && currentPrompt && (
            <div className="bg-blue-50 p-3 rounded-lg">
              <p className="text-sm text-blue-800">{currentPrompt}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {generatedImages.length > 0 && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Imagens Geradas ({generatedImages.length}/{imagePrompts.length})
          </h2>
          
          {['Delivery', 'Restaurantes', 'Petshop', 'Negócios Locais'].map(category => {
            const categoryImages = generatedImages.filter(img => img.category === category);
            
            if (categoryImages.length === 0) return null;
            
            return (
              <div key={category} className="space-y-4">
                <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                  {category}
                  <Badge variant="outline">{categoryImages.length} imagens</Badge>
                </h3>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categoryImages.map((image, index) => (
                    <Card key={index} className="overflow-hidden">
                      <div className="aspect-[4/3] overflow-hidden">
                        <img 
                          src={image.imageURL}
                          alt={image.altText}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                          width={1024}
                          height={768}
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <CardContent className="p-4 space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm text-gray-600 flex-1">{image.altText}</p>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => copyAltText(image.altText)}
                            className="shrink-0"
                          >
                            <Copy className="w-4 h-4" />
                          </Button>
                        </div>
                        
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={() => downloadImage(image.imageURL, `${category.toLowerCase()}-${index + 1}.webp`)}
                            className="flex-1"
                          >
                            <Download className="w-4 h-4 mr-1" />
                            Download
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => window.open(image.imageURL, '_blank')}
                          >
                            Ver Original
                          </Button>
                        </div>
                        
                        <div className="text-xs text-gray-500 space-y-1">
                          <div>Formato: WEBP | Resolução: 1024x768</div>
                          <div>Seed: {image.seed}</div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {generatedImages.length > 0 && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-6 h-6 text-green-600 shrink-0 mt-0.5" />
              <div className="space-y-2">
                <h3 className="font-semibold text-green-800">Imagens Prontas para Uso!</h3>
                <p className="text-green-700 text-sm">
                  Todas as imagens foram geradas em alta qualidade (1024x768) e otimizadas para web no formato WEBP. 
                  Os alt texts estão prontos para SEO e incluem referência a 2025.
                </p>
                <div className="text-xs text-green-600 space-y-1">
                  <div>✓ Formato otimizado: WEBP</div>
                  <div>✓ Resolução adequada: 1024x768</div>
                  <div>✓ Alt text SEO otimizado incluído</div>
                  <div>✓ Temas específicos para cada categoria</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default RunwareImageGenerator;