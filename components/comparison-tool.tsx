'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Plus, X } from 'lucide-react'

interface Item {
  id: string
  text: string
}

export function ComparisonTool() {
  const [title, setTitle] = useState('')
  const [pros, setPros] = useState<Item[]>([])
  const [cons, setCons] = useState<Item[]>([])
  const [proInput, setProInput] = useState('')
  const [conInput, setConInput] = useState('')

  const addPro = () => {
    if (proInput.trim()) {
      setPros([...pros, { id: Date.now().toString(), text: proInput }])
      setProInput('')
    }
  }

  const addCon = () => {
    if (conInput.trim()) {
      setCons([...cons, { id: Date.now().toString(), text: conInput }])
      setConInput('')
    }
  }

  const removePro = (id: string) => {
    setPros(pros.filter((item) => item.id !== id))
  }

  const removeCon = (id: string) => {
    setCons(cons.filter((item) => item.id !== id))
  }

  const handleProKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addPro()
    }
  }

  const handleConKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addCon()
    }
  }

  const clearAll = () => {
    setTitle('')
    setPros([])
    setCons([])
    setProInput('')
    setConInput('')
  }

  return (
    <div className="space-y-6">
      {(pros.length > 0 || cons.length > 0) && (
        <Card className="border-primary/20 bg-card/50 backdrop-blur">
          <CardContent className="p-6">
            <div className="flex items-center justify-center gap-12">
              <div className="text-center">
                <div className="text-6xl font-bold text-green-500 animate-in fade-in zoom-in duration-500">
                  {pros.length}
                </div>
                <div className="mt-2 text-sm font-medium uppercase tracking-wider text-green-500/80">
                  Pros Weight
                </div>
              </div>
              <div className="h-16 w-px bg-border" />
              <div className="text-center">
                <div className="text-6xl font-bold text-destructive animate-in fade-in zoom-in duration-500">
                  {cons.length}
                </div>
                <div className="mt-2 text-sm font-medium uppercase tracking-wider text-destructive/80">
                  Cons Weight
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex items-center justify-between gap-4">
        <Input
          placeholder="What are you deciding? (e.g., Moving to a new city)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="flex-1 border-border bg-card text-lg"
        />
        {(title || pros.length > 0 || cons.length > 0) && (
          <Button variant="outline" onClick={clearAll}>
            Clear All
          </Button>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-2 border-green-500/30 bg-gradient-to-br from-card to-green-500/5 shadow-lg shadow-green-500/10">
          <CardHeader className="border-b border-green-500/20 bg-green-500/10">
            <CardTitle className="flex items-center justify-between text-foreground">
              <span className="text-xl">Pros</span>
              <span className="rounded-full bg-green-500 px-4 py-1.5 text-base font-bold text-white shadow-sm">
                +{pros.length}
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 p-6">
            <div className="flex gap-2">
              <Input
                placeholder="Add a pro..."
                value={proInput}
                onChange={(e) => setProInput(e.target.value)}
                onKeyPress={handleProKeyPress}
                className="flex-1 border-green-500/30 bg-background focus-visible:ring-green-500"
              />
              <Button
                onClick={addPro}
                size="icon"
                className="shrink-0 bg-green-500 shadow-md shadow-green-500/20 hover:bg-green-600 hover:shadow-lg hover:shadow-green-500/30 transition-all"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-2">
              {pros.length === 0 ? (
                <div className="py-16 text-center text-muted-foreground">
                  No pros yet. Add one above!
                </div>
              ) : (
                pros.map((pro, index) => (
                  <div
                    key={pro.id}
                    className="group flex items-start gap-3 rounded-lg border border-green-500/20 bg-background/80 p-4 shadow-sm transition-all hover:border-green-500/40 hover:bg-green-500/5 hover:shadow-md animate-in fade-in slide-in-from-left duration-300"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-green-500 shadow-sm shadow-green-500/50" />
                    <p className="flex-1 leading-relaxed text-foreground">
                      {pro.text}
                    </p>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removePro(pro.id)}
                      className="h-8 w-8 shrink-0 text-muted-foreground opacity-0 transition-opacity hover:text-foreground group-hover:opacity-100"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-destructive/30 bg-gradient-to-br from-card to-destructive/5 shadow-lg shadow-destructive/10">
          <CardHeader className="border-b border-destructive/20 bg-destructive/10">
            <CardTitle className="flex items-center justify-between text-foreground">
              <span className="text-xl">Cons</span>
              <span className="rounded-full bg-destructive px-4 py-1.5 text-base font-bold text-destructive-foreground shadow-sm">
                +{cons.length}
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 p-6">
            <div className="flex gap-2">
              <Input
                placeholder="Add a con..."
                value={conInput}
                onChange={(e) => setConInput(e.target.value)}
                onKeyPress={handleConKeyPress}
                className="flex-1 border-destructive/30 bg-background focus-visible:ring-destructive"
              />
              <Button
                onClick={addCon}
                size="icon"
                className="shrink-0 bg-destructive shadow-md shadow-destructive/20 hover:bg-destructive/90 hover:shadow-lg hover:shadow-destructive/30 transition-all"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-2">
              {cons.length === 0 ? (
                <div className="py-16 text-center text-muted-foreground">
                  No cons yet. Add one above!
                </div>
              ) : (
                cons.map((con, index) => (
                  <div
                    key={con.id}
                    className="group flex items-start gap-3 rounded-lg border border-destructive/20 bg-background/80 p-4 shadow-sm transition-all hover:border-destructive/40 hover:bg-destructive/5 hover:shadow-md animate-in fade-in slide-in-from-right duration-300"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-destructive shadow-sm shadow-destructive/50" />
                    <p className="flex-1 leading-relaxed text-foreground">
                      {con.text}
                    </p>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeCon(con.id)}
                      className="h-8 w-8 shrink-0 text-muted-foreground opacity-0 transition-opacity hover:text-foreground group-hover:opacity-100"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
