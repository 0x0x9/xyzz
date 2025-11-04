
'use client';

import * as React from 'react';
import { Command as CommandPrimitive } from 'cmdk';
import { X, Search } from 'lucide-react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { usePageTransition } from '@/hooks/use-page-transition';
import { searchContent } from '@/app/actions';
import type { Product } from '@/lib/products';
import type { Post } from '@/lib/blog-data';
import { ALL_APPS_CONFIG } from '@/lib/apps-config';

type SearchResult = {
  products: Product[];
  blogPosts: Post[];
};

export function Navigator({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const { performTransition } = usePageTransition();
  const [search, setSearch] = React.useState('');
  const [results, setResults] = React.useState<SearchResult | null>(null);

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        onOpenChange(!open)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [open, onOpenChange]);


  React.useEffect(() => {
    if (!open) {
      setSearch('');
      setResults(null);
    }
  }, [open]);

  React.useEffect(() => {
    const debounce = setTimeout(async () => {
      if (search.length > 2) {
        const res = await searchContent(search);
        setResults(res);
      } else {
        setResults(null);
      }
    }, 300);

    return () => clearTimeout(debounce);
  }, [search]);


  const handleSelect = (href?: string, onSelect?: () => void) => {
    if (href) {
      performTransition(href);
    }
    onSelect?.();
    onOpenChange(false);
  };
  
  const appItems = ALL_APPS_CONFIG.map(app => ({
    label: app.name,
    icon: app.icon,
    href: `/xos?open=${app.id}`
  }));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="overflow-hidden p-0 shadow-2xl glass-card max-w-2xl">
        <CommandPrimitive
           className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-group]]:px-2 [&_[cmdk-input-wrapper]_svg]:h-5 [&_[cmdk-input-wrapper]_svg]:w-5 [&_[cmdk-input]]:h-12 [&_[cmdk-item]]:px-2 [&_[cmdk-item]]:py-3 [&_[cmdk-item]_svg]:h-5 [&_[cmdk-item]_svg]:w-5"
        >
          <div className="flex items-center border-b border-border/50 px-3" cmdk-input-wrapper="">
            <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
            <CommandPrimitive.Input 
              value={search}
              onValueChange={setSearch}
              className="flex h-11 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="Tapez une commande ou recherchez..."
            />
          </div>
          <CommandPrimitive.List className="max-h-[300px] overflow-y-auto overflow-x-hidden">
            <CommandPrimitive.Empty>Aucun résultat trouvé.</CommandPrimitive.Empty>
            
            {results && results.products.length > 0 && (
              <CommandPrimitive.Group heading="Produits" className="p-2">
                {results.products.map((product) => (
                  <CommandPrimitive.Item
                    key={`product-${product.id}`}
                    value={`product-${product.name}`}
                    onSelect={() => handleSelect(`/store/${product.id}`)}
                    className="flex items-center gap-2 p-2 rounded-md cursor-pointer hover:bg-accent/10 aria-selected:bg-accent/20"
                  >
                    <span>{product.name}</span>
                  </CommandPrimitive.Item>
                ))}
              </CommandPrimitive.Group>
            )}

            {results && results.blogPosts.length > 0 && (
                <CommandPrimitive.Group heading="Blog" className="p-2">
                    {results.blogPosts.map((post) => (
                        <CommandPrimitive.Item
                            key={`blog-${post.slug}`}
                            value={`blog-${post.title}`}
                            onSelect={() => handleSelect(`/blog/${post.slug}`)}
                            className="flex items-center gap-2 p-2 rounded-md cursor-pointer hover:bg-accent/10 aria-selected:bg-accent/20"
                        >
                           <span>{post.title}</span>
                        </CommandPrimitive.Item>
                    ))}
                </CommandPrimitive.Group>
            )}
            
            {!results && (
                 <CommandPrimitive.Group heading="Applications" className="p-2">
                    {appItems.map((item) => (
                        <CommandPrimitive.Item
                            key={item.href}
                            value={item.label}
                            onSelect={() => handleSelect(item.href)}
                            className="flex items-center gap-2 p-2 rounded-md cursor-pointer hover:bg-accent/10 aria-selected:bg-accent/20"
                        >
                            <item.icon className="h-4 w-4 text-muted-foreground" />
                            <span>{item.label}</span>
                        </CommandPrimitive.Item>
                    ))}
                </CommandPrimitive.Group>
            )}

          </CommandPrimitive.List>
        </CommandPrimitive>
      </DialogContent>
    </Dialog>
  );
}
