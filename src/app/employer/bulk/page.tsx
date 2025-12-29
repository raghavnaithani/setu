"use client"

import React, { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Trash, PlusCircle, UploadCloud } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

type Row = {
  workerId?: string
  fullName?: string
  email?: string
  phone?: string
  dateOfBirth?: string
  gender?: string
  city?: string
  state?: string
  pincode?: string
  // Onboarding fields
  role?: string
  zone?: string
  duration?: string
  startDate?: string
  // Results
  _status?: string
}

function parseCSV(text: string) {
  const lines = text.split(/\r?\n/).filter(Boolean)
  const headers = lines[0].split(/,|;|\t/).map((h) => h.trim())
  const rows: Row[] = []
  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(/,|;|\t/).map((c) => c.trim())
    const row: any = {}
    headers.forEach((h, idx) => {
      row[h.trim()] = cols[idx] ?? ""
    })
    rows.push(mapHeadersToRow(row))
  }
  return rows
}

function mapHeadersToRow(obj: Record<string, any>): Row {
  const mapKey = (k: string) => k.toLowerCase().replace(/\s+/g, "")
  const res: Row = {}
  for (const key of Object.keys(obj)) {
    const v = obj[key]
    const k = mapKey(key)
    if (["workerid", "worker_id", "id"].some((x) => k === x)) res.workerId = v
    if (["name", "fullname", "fullName"].some((x) => k.includes(x))) res.fullName = v
    else if (["email"].some((x) => k.includes(x))) res.email = v
    else if (["phone", "mobile"].some((x) => k.includes(x))) res.phone = v
    else if (["dob", "dateofbirth"].some((x) => k.includes(x))) res.dateOfBirth = v
    else if (["gender"].some((x) => k.includes(x))) res.gender = v
    else if (["city"].some((x) => k.includes(x))) res.city = v
    else if (["state"].some((x) => k.includes(x))) res.state = v
    else if (["pincode", "pin"].some((x) => k.includes(x))) res.pincode = v
  }
  return res
}

export default function BulkOnboardPage() {
  const [rows, setRows] = useState<Row[]>([{ fullName: "", email: "", phone: "" }])
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()

  const addRow = () => setRows((r) => [...r, { fullName: "", email: "", phone: "" }])
  const removeRow = (i: number) => setRows((r) => r.filter((_, idx) => idx !== i))
  const updateCell = (i: number, key: keyof Row, value: string) =>
    setRows((r) => r.map((row, idx) => (idx === i ? { ...row, [key]: value } : row)))

  const onFile = async (file?: File) => {
    if (!file) return
    const name = file.name.toLowerCase()
    try {
      if (name.endsWith(".csv")) {
        const text = await file.text()
        const parsed = parseCSV(text)
        setRows(parsed.length ? parsed : rows)
        toast({ title: "Parsed CSV", description: `${parsed.length} rows loaded` })
        return
      }
      if (name.endsWith(".xlsx") || name.endsWith(".xls")) {
        // upload to server for parsing to avoid client-side SheetJS issues
        const fd = new FormData()
        fd.append("file", file)
        const res = await fetch("/api/employer/bulk?parseOnly=1", { method: "POST", body: fd })
        const data = await res.json()
        if (data?.success) {
          const parsed: Row[] = data.data.parsed.map((r: any) => ({ ...r, role: "delivery_partner", zone: "south_delhi", duration: "3_months", startDate: new Date().toISOString().slice(0, 10) }))
          setRows(parsed.length ? parsed : rows)
          toast({ title: "Parsed Excel", description: `${parsed.length} rows loaded` })
        } else {
          toast({ title: "Parse failed", description: data?.error ?? "Could not parse file" })
        }
        return
      }

      toast({ title: "Unsupported file", description: "Please upload CSV or XLSX" })
    } catch (err: any) {
      console.error(err)
      toast({ title: "Parse failed", description: String(err?.message ?? err) })
    }
  }

  const validate = (r: Row) => {
    const errors: string[] = []
    if (!r.fullName || r.fullName.trim().length < 2) errors.push("Name is required")
    if (!r.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.email)) errors.push("Valid email required")
    if (r.phone && !/^\+?[0-9\-\s]{7,15}$/.test(r.phone)) errors.push("Valid phone required")
    return errors
  }

  const submit = async () => {
    setLoading(true)
    try {
      const payload = rows.map((r) => ({
        fullName: r.fullName ?? "",
        email: r.email ?? "",
        phone: r.phone ?? "",
        dateOfBirth: r.dateOfBirth ?? "",
        gender: r.gender ?? "",
        city: r.city ?? "",
        state: r.state ?? "",
        pincode: r.pincode ?? "",
        role: r.role ?? "delivery_partner",
        zone: r.zone ?? "south_delhi",
        duration: r.duration ?? "3_months",
        startDate: r.startDate ?? new Date().toISOString().slice(0, 10),
      }))

      const res = await fetch("/api/employer/bulk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: payload }),
      })

      const data = await res.json()
      if (data?.success) {
        toast({ title: "Bulk registration complete", description: `${data.data.created} created, ${data.data.onboarded?.length ?? 0} onboard requests, ${data.data.errors.length} errors` })
        // update UI rows with statuses
        const statusByKey = new Map<string, string>()
        ;(data.data.onboarded || []).forEach((o: any) => {
          if (o.workerId) statusByKey.set(String(o.workerId), o.status || "pending")
          else if (o.name) statusByKey.set((o.name || "").toLowerCase(), o.status || "pending")
        })
        setRows((rs) =>
          rs.map((r) => ({ ...r, _status: statusByKey.get(r.workerId ?? r.fullName ?? "") ?? undefined })),
        )
      } else {
        toast({ title: "Bulk registration failed", description: data?.error ?? "Unknown error" })
      }
    } catch (err: any) {
      console.error(err)
      toast({ title: "Submit error", description: String(err?.message ?? err) })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Bulk Onboard</h1>
        <p className="text-sm text-muted-foreground font-mono">Upload CSV / Excel or edit rows below to register multiple workers.</p>
      </div>

      <Card className="glow-border">
        <CardHeader>
          <CardTitle className="text-base">Upload / Paste</CardTitle>
          <CardDescription className="font-mono text-xs">CSV or XLSX files are accepted. Use headers like name,email,phone,city,pincode</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 mb-4">
            <label className="flex items-center gap-2 bg-muted px-3 py-2 rounded-md cursor-pointer">
              <UploadCloud className="h-4 w-4" />
              <span className="text-sm font-mono">Choose file</span>
              <input
                onChange={(e) => onFile(e.target.files?.[0])}
                accept=".csv,.xlsx,.xls"
                type="file"
                className="sr-only"
              />
            </label>
            <Button variant="secondary" onClick={() => { navigator.clipboard.readText().then((t) => { try { const parsed = parseCSV(t); setRows(parsed.length ? parsed : rows); toast({ title: 'Pasted CSV', description: `${parsed.length} rows` }) } catch (err) { toast({ title: 'Paste failed', description: 'Could not parse pasted text' }) } }) }}>
              Paste CSV
            </Button>
            <Button variant="ghost" onClick={addRow}>
              <PlusCircle className="h-4 w-4 mr-2" /> Add Row
            </Button>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs font-mono">Name</TableHead>
                  <TableHead className="text-xs font-mono">Email</TableHead>
                  <TableHead className="text-xs font-mono">Phone</TableHead>
                  <TableHead className="text-xs font-mono">City</TableHead>
                  <TableHead className="text-xs font-mono">Pincode</TableHead>
                  <TableHead className="text-xs font-mono">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((r, i) => (
                  <TableRow key={i}>
                    <TableCell>
                      <Input value={r.fullName ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateCell(i, "fullName", e.target.value)} />
                      {/* validation errors for the row */}
                      {validate(r).length > 0 && (
                        <div className="text-xs text-destructive font-mono mt-1">
                          {validate(r).join(" • ")}
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      <Input value={r.email ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateCell(i, "email", e.target.value)} />
                    </TableCell>
                    <TableCell>
                      <Input value={r.phone ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateCell(i, "phone", e.target.value)} />
                    </TableCell>
                  <TableCell>
                    <Select value={r.role ?? "delivery_partner"} onValueChange={(v) => updateCell(i, "role", v)}>
                      <SelectTrigger className="w-[160px] bg-muted border-border">
                        <SelectValue placeholder="Select role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="delivery_partner">Delivery Partner</SelectItem>
                        <SelectItem value="senior_delivery">Senior Delivery</SelectItem>
                        <SelectItem value="warehouse">Warehouse</SelectItem>
                        <SelectItem value="team_lead">Team Lead</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>
                    <Select value={r.zone ?? "south_delhi"} onValueChange={(v) => updateCell(i, "zone", v)}>
                      <SelectTrigger className="w-[120px] bg-muted border-border">
                        <SelectValue placeholder="Select zone" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="north_delhi">North Delhi</SelectItem>
                        <SelectItem value="south_delhi">South Delhi</SelectItem>
                        <SelectItem value="central_delhi">Central</SelectItem>
                        <SelectItem value="east_delhi">East Delhi</SelectItem>
                        <SelectItem value="west_delhi">West Delhi</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>
                    <Select value={r.duration ?? "3_months"} onValueChange={(v) => updateCell(i, "duration", v)}>
                      <SelectTrigger className="w-[110px] bg-muted border-border">
                        <SelectValue placeholder="Duration" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="3_months">3 Months</SelectItem>
                        <SelectItem value="6_months">6 Months</SelectItem>
                        <SelectItem value="1_year">1 Year</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>
                    <Input type="date" value={r.startDate ?? new Date().toISOString().slice(0,10)} onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateCell(i, "startDate", e.target.value)} />
                  </TableCell>
                    <TableCell>
                      <Input value={r.city ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateCell(i, "city", e.target.value)} />
                    </TableCell>
                    <TableCell>
                      <Input value={r.pincode ?? ""} onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateCell(i, "pincode", e.target.value)} />
                    </TableCell>
                  <TableCell>
                    <div className="text-sm font-mono">{r._status ?? "-"}</div>
                  </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon" onClick={() => removeRow(i)}>
                        <Trash className="h-4 w-4 text-destructive" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="flex gap-2 mt-4">
            <Button onClick={submit} disabled={loading}>
              Register All
            </Button>
            <Button variant="ghost" onClick={() => { const errors = rows.map(validate); const hasErrors = errors.some((e) => e.length); if (hasErrors) toast({ title: 'Validation errors', description: 'Some rows have validation problems' }); else toast({ title: 'Validation OK', description: `${rows.length} rows look good` }) }}>
              Validate
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
