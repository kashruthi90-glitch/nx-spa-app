
type Props = {
    tableFields: string[],
    tableData: {[key: string]: string}[],
    totalData?: number,
    numbOfRowsPerPage?: number
}

export function Table(props: Props) {
    const { tableFields, tableData } = props;

    function getTableRowData(data: {[key: string]: string} = {}) {
        const arr = [];

        for (const key in data) {
            arr.push(<td> {data[key as string]} </td>);
        }

        return arr;
    }

    return (
        <table>
            <tr>
                {tableFields.map((header) => (<th> {header} </th>))}
            </tr>
            {tableData.map((data) => {
                return (
                    <tr>
                        {getTableRowData(data)}
                    </tr>
                );
            })}
        </table>
    );
}

export default Table;