
'use client';

import { usePersona } from '@/stores/persona';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Switch } from '@/components/ui/switch';
import { Bot, UserCheck, ShieldCheck } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function SettingsPage() {
    const { tone, setTone, consents, setConsent } = usePersona();

    return (
        <>
        <Header />
        <main className="container mx-auto px-4 py-24 md:py-32">
            <h1 className="text-3xl font-bold mb-8 text-center">Réglages du Clone</h1>
            <div className="max-w-2xl mx-auto space-y-8">
                <Card className="glass-card">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Bot className="h-5 w-5" /> Ton de Voix</CardTitle>
                        <CardDescription>Comment voulez-vous que votre clone communique ?</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <RadioGroup value={tone} onValueChange={(value) => setTone(value as any)} className="grid grid-cols-3 gap-4">
                            <div>
                                <RadioGroupItem value="pro" id="pro" className="peer sr-only" />
                                <Label htmlFor="pro" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                    Professionnel
                                </Label>
                            </div>
                             <div>
                                <RadioGroupItem value="amical" id="amical" className="peer sr-only" />
                                <Label htmlFor="amical" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                    Amical
                                </Label>
                            </div>
                             <div>
                                <RadioGroupItem value="incisif" id="incisif" className="peer sr-only" />
                                <Label htmlFor="incisif" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                    Incisif
                                </Label>
                            </div>
                        </RadioGroup>
                    </CardContent>
                </Card>

                 <Card className="glass-card">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><ShieldCheck className="h-5 w-5" /> Consentements</CardTitle>
                        <CardDescription>Autorisez le clone à accéder à certaines informations pour un contexte plus riche.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between rounded-lg border p-4">
                            <Label htmlFor="clipboard-consent">Lire le presse-papiers</Label>
                            <Switch id="clipboard-consent" checked={consents.clipboard} onCheckedChange={(checked) => setConsent('clipboard', checked)} />
                        </div>
                        <div className="flex items-center justify-between rounded-lg border p-4">
                            <Label htmlFor="extension-consent">Lire le contenu de l'onglet actif (via extension)</Label>
                            <Switch id="extension-consent" checked={consents.extension} onCheckedChange={(checked) => setConsent('extension', checked)} />
                        </div>
                         <div className="flex items-center justify-between rounded-lg border p-4">
                            <Label htmlFor="ocr-consent">Analyser une zone de l'écran (OCR)</Label>
                            <Switch id="ocr-consent" checked={consents.ocr} onCheckedChange={(checked) => setConsent('ocr', checked)} />
                        </div>
                    </CardContent>
                </Card>
            </div>
        </main>
        <Footer />
        </>
    );
}
