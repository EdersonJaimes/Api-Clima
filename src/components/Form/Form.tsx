import { useState, type ChangeEvent, type FormEvent } from "react";
import Alert from "../Alert/Alert";
import { countries } from "../data/countries";
import type { SearchType } from "../types";
import styles from "./Form.module.css";

export default function Form(){

    const [search, setSearch] = useState<SearchType>({
        city: '',
        country: ''
    })

    const [alert, setAlert]= useState('')

    const handleChange = (e: ChangeEvent<HTMLInputElement>| ChangeEvent<HTMLSelectElement>)=>
    {
        setSearch({
            ...search,
            [e.target.name] : e.target.value
        })
    }
    const handleSubmit=(e: FormEvent<HTMLFormElement>)=>{
        e.preventDefault()

        if(Object.values(search).includes('')){
            setAlert('TODOS LOS CAMPOS SON OBLIGATORIOS') 
            return
        }
    }
    return(
        <form 
            className={styles.form}
            onSubmit={handleSubmit}>
            
            {alert && <Alert></Alert>}
            <div className={styles.field}>
                <label htmlFor="city">Ciudad</label>
                <input 
                    id="city" 
                    type="text"
                    name="city"
                    placeholder="Ciudad"
                    value={search.city}
                    onChange={handleChange}
                />
            </div>
            <div className={styles.field}>
                <label htmlFor="country">Pais: </label>
                <select
                    id="country"
                    value={search.country}
                    name="country"
                    onChange={handleChange}>

                    <option value="">-- Selecciones un Pais --</option>
                    {countries.map(country =>(
                        <option
                            key={country.code}
                            value={country.code}
                        >{country.name}</option>       
                ))}
                </select>
            </div>
            <input className={styles.submit} type="submit" value="Consultar Clima" />
        </form>
    )
}