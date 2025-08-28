import { Searchbar } from "../components/Searchbar"
import { Button } from "./Button"
export const Search = () => {
    return <div className="flex items-center justify-between ">
        <Searchbar />
        <Button btnText={"Sign Out"} handleOnclick={() => { }} />
    </div>
}