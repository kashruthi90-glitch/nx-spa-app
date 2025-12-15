import TabComponent from './Components/TabComponent';
import React from 'react';

export const tabDetails = [
    {
        id: 'tab1',
        title: 'tab1',
        TabComponent: () => React.createElement(TabComponent, { displayString: "tab1 content" })
    },
    {
        id: 'tab2',
        title: 'tab2',
        TabComponent: () => React.createElement(TabComponent, { displayString: "tab2 content" })
    },
    {
        id: 'tab3',
        title: 'tab3',
        TabComponent: () => React.createElement(TabComponent, { displayString: "tab3 content" })
    },
    {
        id: 'tab4',
        title: 'tab4',
        TabComponent: () => React.createElement(TabComponent, { displayString: "tab4 content" })
    }
]

export const tableFields = [
    'column1', 'column2', 'column3', 'column4', 'column5'
]

export const tableData = [
    {
        column1: 'row1 column1',
        column2: 'row1 column2',
        column3: 'row1 column3',
        column4: 'row1 column4',
        column5: 'row1 column5'
    },
    {
        column1: 'row2 column1',
        column2: 'row2 column2',
        column3: 'row2 column3',
        column4: 'row2 column4',
        column5: 'row2 column5'
    },
    {
        column1: 'row3 column1',
        column2: 'row3 column2',
        column3: 'row3 column3',
        column4: 'row3 column4',
        column5: 'row3 column5'
    }
]

export const SUPPORTED_CATEGORIES = [
    {
        label: "All",
        value: "all"
    },
    {
        label: "Office",
        value: "office"
    },
    {
        label: "Living Room",
        value: "living_room"
    },
    {
        label: "Kitchen",
        value: "kitchen"
    },
    {
        label: "Bedroom",
        value: "bedrrom"
    },
    {
        label: "Dining",
        value: "dining"
    },
    {
        label: "Kids",
        value: "kids"
    }
];

export const SUPPORTED_COMPANIES = [
    {
        label: "All",
        value: "all"
    },
    {
        label: "Godrej",
        value: "godrej"
    },
    {
        label: "Nilkamal",
        value: "nilkamal"
    },
]

export const SUPPORTED_COLORS = [
    {
        label: "All",
        value: "all"
    },
    {
        label: "red",
        value: "red"
    },
    {
        label: "green",
        value: "green"
    },
]