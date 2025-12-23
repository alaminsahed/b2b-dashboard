"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ChevronDown, ChevronUp, Check, Clock, X } from "lucide-react"

interface ReviewItemProps {
  name: string
  daysOverdue: number
  amount: number
  openAR: number
}

export function ReviewItem({ name, daysOverdue, amount, openAR }: ReviewItemProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [selectedAction, setSelectedAction] = useState<string>("")

  return (
    <Card className="overflow-hidden">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex w-full items-center justify-between bg-accent/30 px-6 py-4 text-left hover:bg-accent/40 transition-colors"
      >
        <span className="text-sm font-medium">
          There is <span className="font-bold">${amount.toLocaleString()}</span> in past due AR
        </span>
        {isExpanded ? (
          <ChevronUp className="h-4 w-4 text-muted-foreground" />
        ) : (
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        )}
      </button>

      {isExpanded && (
        <div className="p-6 space-y-6">
          <div className="space-y-2">
            <p className="text-sm">
              <span className="font-semibold">
                {name}
                {"'"}s
              </span>{" "}
              account is now <span className="font-semibold">{daysOverdue} days past due</span> in the amount of{" "}
              <span className="font-semibold">${amount.toLocaleString()}</span>
            </p>
            <p className="text-sm text-muted-foreground">
              Total <span className="font-medium">Open AR</span> on the account is{" "}
              <span className="font-semibold">${openAR.toLocaleString()}</span>
            </p>
          </div>

          <div className="space-y-4">
            <p className="text-sm font-medium">What would you like to do?</p>
            <RadioGroup value={selectedAction} onValueChange={setSelectedAction} className="space-y-3">
              <div className="flex items-start space-x-3">
                <RadioGroupItem value="slack" id="slack" className="mt-0.5" />
                <Label htmlFor="slack" className="text-sm font-normal cursor-pointer">
                  <div className="flex items-center gap-2">
                    <span>Send internal Slack alert for follow-up to:</span>
                    <Select>
                      <SelectTrigger className="h-8 w-[160px] text-xs">
                        <SelectValue placeholder="Select recipient" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="team">Select recipient</SelectItem>
                        <SelectItem value="john">John Doe</SelectItem>
                        <SelectItem value="jane">Jane Smith</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </Label>
              </div>
              <div className="flex items-center space-x-3">
                <RadioGroupItem value="email" id="email" />
                <Label htmlFor="email" className="text-sm font-normal cursor-pointer">
                  Draft email to customer reminding them of the open invoice
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="flex gap-3">
            <Button className="flex-1 bg-transparent" variant="outline">
              <Check className="mr-2 h-4 w-4" />
              Confirm Action
            </Button>
            <Button className="flex-1 bg-transparent" variant="outline">
              <Clock className="mr-2 h-4 w-4" />
              Remind Me Later
            </Button>
            <Button className="flex-1 bg-transparent" variant="outline">
              <X className="mr-2 h-4 w-4" />
              Dismiss and Delete
            </Button>
          </div>
        </div>
      )}
    </Card>
  )
}
