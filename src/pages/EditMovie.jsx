import { useState } from "react"
import http from "../api/api-client"
import { useNavigate, useParams } from "react-router"

export default function EditMovie() {
    const navigate = useNavigate()

    const params = useParams()

    // membuat state loading
    const [isLoading, setIsLoading] = useState(false)

    // membuat state form
    const [form, setForm] = useState({
        title: "",
        director: "",
        release_year: ""
    })

    const handleOnChange = (event) => {
        const { value, name } = event.target

        setForm({
            ...form,
            [name]: value
        })
    }

    const fetchMovie = () => {
        try {
            setIsLoading(true)

            const response = await http.put(`/movies/${params.id}`, form)

            console.log(response);

            
            if (response.status == 200) {
                navigate("/", {
                    replace: true
                })
            }
        } catch (error) {
            console.log(error);
        } finally {
            setIsLoading(false)
        }
    }

    const onSubmit = async (event) => {
        event.preventDefault()
        try {
            setIsLoading(true)
            
            const response = await http.post("/movies", form)

            console.log(response);

            if(response.status == 201){
                navigate("/", {
                    replace : true
                })
            }
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        fetchMovie()
    },  [params.id])

    return (
        <div>
            <h1>Edit Movie</h1>
            <form onSubmit={onSubmit}>
                <div>
                    <label>Title : </label>
                    <input value={form.title} onChange={handleOnChange} name="title" placeholder="Title" />
                </div>
                <div>
                    <label>Director : </label>
                    <input value={form.director} onChange={handleOnChange} name="director" placeholder="Director" />
                </div>
                <div>
                    <label>Release Year : </label>
                    <input value={form.release_year} onChange={handleOnChange} name="release_year" placeholder="Release Year" />
                </div>
                <button type="sumit">
                    Simpan
                </button>
            </form>
        </div>
    )
}
