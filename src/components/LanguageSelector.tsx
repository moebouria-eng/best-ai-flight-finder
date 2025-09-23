import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from "react-router-dom";
import { Globe } from "lucide-react";

export const LanguageSelector = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const currentLang = location.pathname === '/en' ? 'en' : 'fr';
  
  const switchLanguage = () => {
    if (currentLang === 'fr') {
      navigate('/en');
    } else {
      navigate('/');
    }
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={switchLanguage}
      className="flex items-center gap-2 bg-card/80 backdrop-blur-sm hover:bg-accent"
    >
      <Globe className="h-4 w-4" />
      {currentLang === 'fr' ? 'EN' : 'FR'}
    </Button>
  );
};