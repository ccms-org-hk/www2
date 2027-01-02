'use client';

import Grid from '@mui/material/Grid';
import Banner from './Banner';
import SiteShell from './SiteShell';

import { styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    // backgroundColor: theme.palette.common.black,
    backgroundColor: '#d9edf7',
    // color: theme.palette.common.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 18,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(odd)': {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}));

function createData(
  date: string,
  topic: string,
  speaker: string,
  bible: string,
) {
  return { date, topic, speaker, bible};
}

const rows = [
  createData("2027-01-03","向成熟進發","錢國偉 牧師","路 2:40-52"),
  createData("2026-12-27","從異象，看崇拜","賴康儀 幹事","賽 6:1-8"),
  createData("2026-12-25","「向下行」的榮耀","錢國偉 牧師","腓 2:5-11"),
  createData("2026-12-20","愛是安靜的雷聲","趙敏華 女士","太 1:19-21"),
  createData("2026-12-13","快快樂樂去服侍","梁毓榮 長老","西 3:12-14"),
  createData("2026-12-06","和平之君與不和平的世界","錢國偉 牧師","賽 11:6-10"),
  createData("2026-11-29","主裡的盼望","賀文亮 傳道","羅 15:1-7"),
  createData("2026-11-22","主是谷中百合花","錢國偉 牧師","歌 2:1; 太 6:28-30"),
  createData("2026-11-15","建造城牆的雙手","林偉漢 先生","尼 4:7-20"),
  createData("2026-11-08","要作錢的主人","賀文亮 傳道","林後 8:1-24"),
  createData("2026-11-01","主阿！你是誰？我當作甚麽？","李潤洪 牧師","徒 22:3-11"),
  createData("2026-10-25","睇你點揀","朱幼成 牧師","羅 6:12-23"),
  createData("2026-10-18","生命頌 頌生命","吉中嗚 牧師","詩 103:1-22"),
  createData("2026-10-11","Do something new, O'Lord.","黃智輝 牧師","賽 43:18-20"),
  createData("2026-10-02","重塑事奉心","錢國偉 牧師","林後 5:11-21, 6:3-10"),
  // createData("2026-09-27","永遠的榮耀","賀文亮 傳道","林後 4:1-18, 5:1-10"),
  // createData("2026-09-20","聽道又行道的人：願我們都謙卑領受神的話語","馬路生 傳道","雅 1:19-25"),
  // createData("2026-09-13","成為合一的「我們」","錢國偉 牧師","加 2:11-18"),
  // createData("2026-09-06","耶穌真是上帝的兒子又如何?","李潤洪 牧師","太 14:22-33"),
  // createData("2026-08-30","事奉者的孤獨與榮耀","錢國偉 牧師","林後 2:14-16, 3:1-18"),
  // createData("2026-08-23","愛弟兄","賀文亮 傳道","林後 1:1-24, 2:1-11"),
  // createData("2026-08-16","棄驕傲，學謙卑","錢國偉 牧師","箴 15:31-33, 16:18-19, 18:11-12"),
  // createData("2026-08-09","活出敬拜的生命","賴康儀 姊妹","羅 12:1-2"),
  // createData("2026-08-02","人生選擇","賀文亮 傳道","箴 14:29-30, 16:32-33, 19:11"),
  // createData("2026-07-19","同歸於基督，以他為首","關浩然 牧師","弗 1:8-10, 2:13-22"),
  // createData("2026-07-12","邁向新里程","麥漢勳 牧師","書 5:1-15"),  
  // createData("2026-07-05","要認識主耶穌更真更深，聽從祂的話來為人","李潤洪 牧師","可 9:1-13"),
  // createData("2026-06-28","家庭蒙福之路–孕育才德的婦人","錢國偉 牧師","箴 31:10-31"),
  // createData("2026-06-21","你們就是我們的榮耀和喜樂","樊樂軒 宣教士","帖前 5:8-11"),
  // createData("2026-06-14","活水江河","孫國鈞 牧師","約 7:37-44"),
  // createData("2026-06-07","祢的慈愛","趙竹子 師母","詩 63:3-8"),
];

const bannerContent = {
  id: 1,
  description: '崇拜講道',
};

export default function Sermon() {
  return (
    <SiteShell>
        <main>
          <Banner post={bannerContent} />

          <Grid container spacing={4} sx={{mt:'30px',}}>
            <TableContainer component={Paper} sx={{mx:'30px',}}>
              <Table sx={{ minWidth: 400 }} aria-label="customized table">
                <TableHead>
                  <TableRow>
                    <StyledTableCell>日期</StyledTableCell>
                    <StyledTableCell>講題</StyledTableCell>
                    <StyledTableCell>講員</StyledTableCell>
                    <StyledTableCell>經文</StyledTableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {rows.map((row) => (
                    <StyledTableRow key={row.date}>
                      <StyledTableCell component="th" scope="row">
                        {row.date}
                      </StyledTableCell>
                      <StyledTableCell>{row.topic}</StyledTableCell>
                      <StyledTableCell>{row.speaker}</StyledTableCell>
                      <StyledTableCell>{row.bible}</StyledTableCell>
                    </StyledTableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Grid>
        </main>
      </SiteShell>
  );
}
