import { getPopulation } from "../api/population";
import { useState, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, Legend, ResponsiveContainer} from "recharts";


const Colors = [
    "#3b82f6",
    "#06b6d4",
    "#10b981",
    "#f59e0b",
    "#ef4444",
]
const Population = () => {
    const [population, setPopulation] = useState([])
    const [startYear, setStartYear] = useState("2012")
    const [endYear, setEndYear] = useState("2016")

    useEffect(() => {
        const fetchPopulation = async () => {
            try{
                const data = await getPopulation()
                setPopulation(data)
            }catch(error){
                console.error(error)
            }
        }

        fetchPopulation()
    },[])

    const filteredPopulation = population.filter((item) => {
        const year = Number(item.date)
        return year >= Number(startYear) && year <= Number(endYear)
    })

    const years = [...population].map( item => item.date).sort()

    const isInvalidRange = Number(startYear) > Number(endYear);


    return(
        <div className="container">
            <h1>US Population</h1>

            <div className="filter-container">
                <div>
                    <label>Start Year</label>
                    <select
                        value={startYear}
                        onChange={(e) => setStartYear(e.target.value)}
                    >
                        {years.map((year) => (
                            <option key={year} value={year}>
                                {year}
                            </option>
                        ))}

                    </select>
                </div>
                <div>
                    <label>End Year</label>
                    <select
                        value={endYear}
                        onChange={(e) => setEndYear(e.target.value)}
                    >
                        {years
                            .map((year) => (
                                <option key={year} value={year}>
                                    {year}
                                </option>
                        ))}

                    </select>
                </div>
            </div>

            {isInvalidRange && (
            <p className="error-message">
                Start Year cannot be greater than End Year.
            </p>
            )}

            {!isInvalidRange && (
                <div className="chart-card">
                    <div className="charts">
                        <div className="chart-item">
                            <ResponsiveContainer width="100%" height={400}>
                                <LineChart data={filteredPopulation}>
                                    <XAxis dataKey="date"/>
                                    <YAxis tickFormatter={(value) => 
                                        `${(value/1000000).toFixed()}M`
                                    }/>
                                    <Tooltip formatter={(value) => [
                                        `${(value/1000000).toFixed()} Million`,
                                        "Population"
                                    ]
                                    }/>
                                    <Line 
                                        type="monotone"
                                        dataKey="value"
                                        stroke="#2563eb"
                                        strokeWidth={3}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="chart-item">
                            <ResponsiveContainer width="100%" height={400}>
                                <PieChart>
                                    <Pie
                                        data={filteredPopulation}
                                        dataKey="value"
                                        nameKey="date"
                                        outerRadius={120}
                                        label={({name}) => name}
                                        >
                                            {filteredPopulation.map((item, index) => (
                                                <Cell 
                                                    key={index}
                                                    fill={Colors[index % Colors.length]}
                                                />
                                            ))}
                                    </Pie>
                                    <Tooltip formatter={(value) => [
                                        `${(value/1000000).toFixed()} Million`,
                                        "Population",
                                    ]
                                    }/>
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Population