import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Megaphone, Loader2 } from "lucide-react";
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { toast } from "@/hooks/use-toast";

interface CalendarPublishButtonProps {
  isPublished: boolean;
  isDraft: boolean;
  canPublish: boolean;
  isPublishing?: boolean;
  publishedAt?: string;
  version?: number;
  onPublish: () => Promise<boolean>;
  onUnpublish: () => Promise<boolean>;
  disabled?: boolean;
}

export const CalendarPublishButton: React.FC<CalendarPublishButtonProps> = ({
  isPublished,
  isDraft,
  canPublish,
  isPublishing = false,
  publishedAt,
  version = 1,
  onPublish,
  onUnpublish,
  disabled = false
}) => {
  const [showPublishDialog, setShowPublishDialog] = useState(false);
  const [showUnpublishDialog, setShowUnpublishDialog] = useState(false);

  const handleClick = () => {
    if (!canPublish) {
      toast({
        title: "Sin permisos",
        description: "No tiene permisos para publicar calendarios",
        variant: "destructive"
      });
      return;
    }

    if (isDraft) {
      setShowPublishDialog(true);
    } else if (isPublished) {
      setShowUnpublishDialog(true);
    }
  };

  const handlePublish = async () => {
    const success = await onPublish();
    setShowPublishDialog(false);
    
    if (success) {
      toast({
        title: "Calendario publicado",
        description: "El calendario ha sido publicado exitosamente",
      });
    }
  };

  const handleUnpublish = async () => {
    const success = await onUnpublish();
    setShowUnpublishDialog(false);
    
    if (success) {
      toast({
        title: "Calendario en borrador",
        description: "El calendario ha vuelto al estado de borrador",
      });
    }
  };

  const getTooltipText = () => {
    if (!canPublish) return "Sin permisos para publicar";
    if (isPublishing) return "Procesando...";
    if (isDraft) return "Publicar calendario";
    if (isPublished) return `Publicado v${version} - Clic para modificar`;
    return "Publicar calendario";
  };

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), "dd/MM/yyyy 'a las' HH:mm", { locale: es });
    } catch {
      return "Fecha no disponible";
    }
  };

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="h-6 w-6 p-0 hover:bg-accent"
            onClick={handleClick}
            disabled={disabled || isPublishing || !canPublish}
          >
            {isPublishing ? (
              <Loader2 className="h-2.5 w-2.5 animate-spin" />
            ) : (
              <Megaphone 
                className={`h-2.5 w-2.5 ${
                  isPublished 
                    ? 'text-red-600 dark:text-red-400' 
                    : 'text-muted-foreground'
                }`} 
              />
            )}
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p className="text-[9px]">{getTooltipText()}</p>
        </TooltipContent>
      </Tooltip>

      {/* Publish Dialog */}
      <AlertDialog open={showPublishDialog} onOpenChange={setShowPublishDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Publicar Calendario</AlertDialogTitle>
            <AlertDialogDescription>
              ¿Está seguro de que desea publicar este calendario?
              <br /><br />
              <strong>Una vez publicado:</strong>
              <ul className="mt-2 ml-4 list-disc text-sm">
                <li>No se podrán realizar modificaciones</li>
                <li>Se enviará la versión {version} a los empleados</li>
                <li>El calendario quedará marcado como "Publicado"</li>
              </ul>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handlePublish}>
              Publicar Calendario
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Unpublish Dialog */}
      <AlertDialog open={showUnpublishDialog} onOpenChange={setShowUnpublishDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Modificar Calendario Publicado</AlertDialogTitle>
            <AlertDialogDescription>
              <div className="space-y-3">
                <div>
                  <strong>Estado actual:</strong> Publicado
                </div>
                {publishedAt && (
                  <div>
                    <strong>Fecha de publicación:</strong> {formatDate(publishedAt)}
                  </div>
                )}
                <div>
                  <strong>Versión:</strong> {version}
                </div>
                
                <div className="pt-2 border-t">
                  <p className="text-sm">
                    ¿Desea hacer modificaciones al calendario?
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    El calendario volverá al estado de "Borrador" y podrá editarlo nuevamente.
                  </p>
                </div>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleUnpublish}>
              Sí, modificar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </TooltipProvider>
  );
};