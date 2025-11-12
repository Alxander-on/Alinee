import { useState } from "react";

export interface FormData{
    razon       :      string;
    fecha       :      string;
    rfc         :      string;
    domicilio   :      string;
    telefono    :      string;
    correo      :      string;  
    actividad   :      string;
    capital     :      string;
    nempleados  :      string;
    banco       :      string;
    sitio      :      string;
    regimen     :      string;
    notario     :      string;
    imagen      :      string;

}

interface UseForm {
    form: FormData;
    formList: FormData[];
    handleInputChange: ( fieldName: keyof FormData, value: string ) => void;
    handleSubmit: () => void;
}

export const useForm = (): UseForm => {

    const initialForm: FormData = {
        razon: "",
        fecha: "",
        rfc: "",
        domicilio: "",
        telefono: "",
        correo: "",
        actividad: "",
        capital: "",
        nempleados: "",
        banco: "",
        sitio: "",
        regimen: "",
        notario: "",
        imagen: ""
    }

    const [ form, setForm ] = useState<FormData>( initialForm );

    const [ formList, setFormList ] = useState<FormData[]>([]);

    const handleInputChange = ( fieldName: keyof FormData, value: string ) => {
        setForm( (prevData) => ({
            ...prevData,
            [fieldName] : value
        }));
    }

    const handleSubmit = () => {
        setFormList( (prevList) => [ ...prevList, form ] );
        setForm( initialForm );
    }

    return { form, formList, handleInputChange, handleSubmit };

}