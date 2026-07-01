"use client"

import { useState, useEffect } from "react"
import { Search, Command, FileText, Lightbulb, Users, Trophy } from "lucide-react"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"
import { useRouter } from "next/navigation"

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  return (
    <>
      <button 
        onClick={() => setOpen(true)}
        className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors border border-slate-200"
      >
        <Search className="h-4 w-4" />
        <span className="text-xs font-medium">Search knowledge...</span>
        <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-white px-1.5 font-mono text-[10px] font-medium text-slate-500 opacity-100">
          <span className="text-xs">⌘</span>K
        </kbd>
      </button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Search everything in KMS..." />
        <CommandList className="max-h-[300px]">
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Knowledge & Docs">
            <CommandItem onSelect={() => { router.push('/knowledge'); setOpen(false) }}>
              <FileText className="mr-2 h-4 w-4" />
              <span>IT Security Policy 2024</span>
            </CommandItem>
            <CommandItem onSelect={() => { router.push('/knowledge'); setOpen(false) }}>
              <FileText className="mr-2 h-4 w-4" />
              <span>Marketing Strategy Q3</span>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Innovation & Ideas">
            <CommandItem onSelect={() => { router.push('/innovation'); setOpen(false) }}>
              <Lightbulb className="mr-2 h-4 w-4 text-orange-500" />
              <span>Smart Energy Tracking Project</span>
            </CommandItem>
            <CommandItem onSelect={() => { router.push('/innovation'); setOpen(false) }}>
              <Lightbulb className="mr-2 h-4 w-4 text-orange-500" />
              <span>AI Customer Service Bot</span>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Actions">
            <CommandItem onSelect={() => { router.push('/challenge'); setOpen(false) }}>
              <Trophy className="mr-2 h-4 w-4 text-yellow-500" />
              <span>Start Knowledge Quiz</span>
            </CommandItem>
            <CommandItem onSelect={() => { router.push('/community'); setOpen(false) }}>
              <Users className="mr-2 h-4 w-4 text-blue-500" />
              <span>Join Innovation Group</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  )
}
