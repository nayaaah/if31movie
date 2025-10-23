import { useCallback, useEffect, useState } from "react"
import http from "../api/api-client"

export default function ListMovie() {
    // membuat state loading
    const [isLoading, setLoading] = useState(false)
    // membuat state movies (menampung list movie)
    const [movies, setMovies] = useState([])

    const fetchMovies = useCallback(async () => {
        try {
            setLoading(true) // merubah state saat ini menjadi loading

            // mengambil data movie dari endpoint "/movies"
            const response = await http.get("/movies")

            console.log(response.data.data);
            
            setMovies(response.data.data)
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false) // merubah state saat ini menjadi tidak loading
        }
    }, [])

    useEffect(() => {
        fetchMovies()
    }, [fetchMovies])
    
    return (
        <div>
            <h1>List Movie</h1>
            <table>
                <thead>
                    <tr>
                        <th>No</th>
                        <th>Judul</th>
                        <th>Director</th>
                        <th>Release Year</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        movies.map((item, index) => {
                            return <tr key={item.id}>
                                <td>{index + 1}</td>
                                <td>{item.title}</td>
                                <td>{item.director}</td>
                                <td>{item.release_year}</td>
                                <td>
                                    <Navlink to={'/edit-movie/${item.id}'}>Edit</Navlink>
                                    <button
                                        onclick={() => handleDeleteMovie(item.id)}>Hapus</button>
                                </td>
                            </tr>
                        })
                    }
                </tbody>
            </table>
        </div>
    )
}
