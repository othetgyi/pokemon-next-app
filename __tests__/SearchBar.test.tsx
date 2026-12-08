import {render, screen} from "@testing-library/react";
import "@testing-library/jest-dom";
import SearchBar from "../src/app/components/SearchBar";

describe("Search bar", () => {
    it("displays a search bar", () => {

        render(<SearchBar
            handleSubmit={function (_event: React.FormEvent<HTMLFormElement>): void | Promise<void> {
                throw new Error("Function not implemented.");
            }} onChange={function (_event: React.ChangeEvent<HTMLInputElement>): void {
            throw new Error("Function not implemented.");
        }} value={""} isValid={false} error={""} isSearching={false}/>)

        const div = screen.getByText("Search for Pokemon");
        expect(div).toBeInTheDocument();
    })

})
