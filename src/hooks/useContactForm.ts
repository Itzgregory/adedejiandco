import { useState } from "react";

type FormState = { 
  name: string; 
  email: string; 
  phone: string; 
  subject: string; 
  message: string 
};

type FormStatus = "idle" | "sending" | "sent" | "error";

const EMPTY_FORM: FormState = { 
  name: "", 
  email: "", 
  phone: "", 
  subject: "", 
  message: "" 
};

export function useContactForm() {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [status, setStatus] = useState<FormStatus>("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1400));
      
      setStatus("sent");
      setForm(EMPTY_FORM);
    } catch (error) {
      setStatus("error");
    }
  };

  const handleReset = () => {
    setStatus("idle");
    setForm(EMPTY_FORM);
  };

  return {
    form,
    status,
    handleChange,
    handleSubmit,
    handleReset,
    isSubmitting: status === "sending",
    isSuccess: status === "sent",
    isError: status === "error"
  };
}