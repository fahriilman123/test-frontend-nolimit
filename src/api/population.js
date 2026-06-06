const BASE_URL = "https://api.worldbank.org/v2/country/US/indicator/SP.POP.TOTL?date=2012:2016&format=json"

export const getPopulation = async () => {
    const response = await fetch(BASE_URL)

    if(!response.ok){
        throw new Error("Failed to fetch population data")
    }

    const data = await response.json()

    return data[1]
}