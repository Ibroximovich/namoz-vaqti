import  { type FC } from 'react';
import {  Table  } from 'antd';

interface DataType {
  id: string;
  title: string;
  dataIndex: string;
}


const CustomTable:FC<{columns:DataType[],data:DataType[]}> = ({columns,data}) => {
return(
     
        <Table<DataType> scroll={{ x: 'max-content' }} loading={data.length > 0 ? false : true} columns={columns} dataSource={data} />
      
  )
}

export default CustomTable;