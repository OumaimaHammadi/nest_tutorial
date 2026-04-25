import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Patch, Post, Query, Res } from '@nestjs/common';
import { StudentService } from './student.service';
import { CreateStudentDto } from './dto/create-student.dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto/update-student.dto';

@Controller('student')
export class StudentController {
    constructor(private readonly studentService: StudentService){}


 

    // @Get()
    // FindAllStudent(){
    //     return 'Find All Student information'

    // }


    // @Get()
    // FindAllStudent(@Res() response) {
    //   return response.status(200).send('Find All Student information');
    // }


     @Get()
    FindAllStudent(){
        return this.studentService.findAll()


    }




    @Get(':id')
    findOne(@Param('id') id: number) {
 

    return this.studentService.findOne(id)

    }


    @Post()
    //@HttpCode(HttpStatus.GONE)
    create(@Body() createStudentDto:CreateStudentDto) {
    return this.studentService.create(createStudentDto)
    }


    @Patch(':id')
    UpdateOne(@Param('id') id: string, @Body() updateStudentDto:UpdateStudentDto) {
        return this.studentService.update(id,updateStudentDto)
    }


    @Delete(':id')
    DeleteOne(@Param('id') id: string) {
        return this.studentService.remove(id)
    }


    @Get()
    findAll(@Query() query ){
        const {limit,offset}=query
        return `All student (limit:${limit} items) - (offset:${offset} items) `

    }


}
