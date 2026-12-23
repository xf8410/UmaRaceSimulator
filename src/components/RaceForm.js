import React, { useState, useCallback } from 'react'

// import { useSelector, useDispatch } from 'react-redux'
// import * as racesActions from '../features/races/racesSlice'

import RaceSimulator from './RaceSimulator'
const RaceForm = () => {

	const [ simulateCount, setSimulateCount ] = useState(50)
	const [ result, setResult ] = useState([])
	const [ count, setCount ] = useState(0)

	const resultAdd = useCallback(res => {
		console.log(res)
		setResult(result.concat(res))
		setCount(count + 1)
	}, [count])

	const avgResult = () => {
		let avg = 0
		console.log(result)
		for (let res of result) {
			avg += res
		}
		// console.log(avg)
		avg /= count
		return <div>模拟完成：{count} 次平均位置差（马娘 A − 马娘 B，约全程 2/3 处）为 {avg} 米</div>

	}
	const umas = [
		{
			// umaId: 'skyblade',
			// status: {
			// 	speed: 1140,
			// 	stamina: 678,
			// 	power: 657,
			// 	guts: 436,
			// 	wisdom: 955,
			// },
			umaId: 'skyblade2',
			status: {
				speed: 1140,
				stamina: 678,
				power: 900,
				guts: 436,
				wisdom: 1000,
			},
			usingStyle: '1',
			fit: {
		    surface: 'A',
		    dist: 'S',
		    style: 'A',
		  },
	  	motivation: '1'
	  }, 
	  {
	  	umaId: 'chu',
			status: {
				speed: 1193,
				stamina: 789,
				power: 759,
				guts: 365,
				wisdom: 1057,
			},
			usingStyle: '1',
			fit: {
			  surface: 'A',
			  dist: 'S',
			  style: 'A',
			},
			motivation: '1',
		}
	]

  const option = {
    courseId: '10009',
    trackId: '10906',
    groundCond: '1',
    weather: '1',
    season: '1',
	}

	return (
		<React.Fragment>
			<h1>赛马娘比赛模拟器（2021 早期版 · 汉化）</h1>
			<p>硬编码条件：阪神草地 2200m（内圈），两匹跑法为「逃」的马娘（适性 A/S/A、心情好调），共模拟 {simulateCount} 次。</p>
			<p>注意：参数为 2021 年社区近似，非现版本数据；模拟只推进到约全程 2/3 处，结果为该处平均位置差，不是终点差距或胜率。详见仓库 README。</p>
			<p>{count < simulateCount ? '模拟中：已完成 ' + count + ' / ' + simulateCount + ' 次' : '模拟已完成'}</p>
			{ count < simulateCount &&
				<RaceSimulator count={count} resultAdd={resultAdd} umas={umas} option={option} />
			} {
				count >= simulateCount && avgResult()
			}

		</React.Fragment>
	)
}





export default RaceForm;