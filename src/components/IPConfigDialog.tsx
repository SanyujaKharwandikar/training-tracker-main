import { useState } from "react";
import { Settings, Wifi } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

interface IPConfigDialogProps {
  currentIP: string;
  onSave: (ip: string) => void;
}

export function IPConfigDialog({ currentIP, onSave }: IPConfigDialogProps) {
  const [ip, setIP] = useState(currentIP);
  const [open, setOpen] = useState(false);

  const handleSave = () => {
    // Basic IP validation
    const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/;
    if (!ipRegex.test(ip)) {
      toast.error("Please enter a valid IP address");
      return;
    }
    
    onSave(ip);
    toast.success(`ESP32 IP updated to ${ip}`);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="p-2 rounded-lg hover:bg-muted transition-colors" title="Configure ESP32 IP">
          <Settings className="w-4 h-4 text-muted-foreground" />
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Wifi className="w-5 h-5 text-primary" />
            Wireless Configuration
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <p className="text-sm text-muted-foreground">
            Enter your ESP32's IP address on the local WiFi network. 
            Make sure both your laptop and ESP32 are connected to the same network.
          </p>
          
          <div className="space-y-2">
            <Label htmlFor="ip">ESP32 IP Address</Label>
            <Input
              id="ip"
              value={ip}
              onChange={(e) => setIP(e.target.value)}
              placeholder="192.168.1.100"
              className="font-mono"
            />
          </div>

          <div className="p-3 rounded-lg bg-accent/50 border border-border">
            <h4 className="text-xs font-medium text-foreground mb-2">How to find ESP32 IP:</h4>
            <ol className="text-xs text-muted-foreground space-y-1">
              <li>1. Upload WiFi code to ESP32 (connect once via USB)</li>
              <li>2. Open Serial Monitor at 115200 baud</li>
              <li>3. ESP32 will print its IP when connected</li>
              <li>4. Enter that IP above</li>
            </ol>
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            Save & Connect
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
