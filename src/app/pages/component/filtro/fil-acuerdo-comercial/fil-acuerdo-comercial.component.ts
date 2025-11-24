import { Component, EventEmitter, Output } from '@angular/core';
import { AcuerdoComercial } from 'src/app/modelo/component/acuerdoComercial ';
import { AcuerdoComercialService } from 'src/app/servicio/component/acuerdoComercial.service';

@Component({
  selector: 'app-fil-acuerdo-comercial',
  templateUrl: './fil-acuerdo-comercial.component.html',
  styleUrls: ['./fil-acuerdo-comercial.component.css']
})
export class FilAcuerdoComercialComponent {



@Output()
  filter: EventEmitter<AcuerdoComercial[]> = new EventEmitter<AcuerdoComercial[]>();

  proccess: Boolean;
  public search: string = "";
  public oldSearch: String = "";
  


  /* Searcheable table Filter */
  public limit: number;
  public page: number;
  public nextPage!: number;
  public prevPage!: any;

  public lastPage!: any;
  public count!: Number;
  public limits: Number[] = [5, 10, 25, 50, 100];
  currentBlockStart = 1; // Página inicial del bloque actual
  getPageBlocks(): number[] {
    const pageNumbers = Array(this.lastPage).fill(0).map((x, i) => i + 1);
    const startIndex = Math.max(0, this.page - 3); // Ajusta el índice para mostrar 5 páginas
    const endIndex = Math.min(this.lastPage - 1, startIndex + 4); // Limita al máximo de páginas
    return pageNumbers.slice(startIndex, endIndex + 1);
  }

  setPage(page: number) {
    this.page = page;
    const blockStart = Math.max(1, this.page - 2);
    if (blockStart !== this.currentBlockStart) {
      this.currentBlockStart = blockStart;
    }
    this.list();
  }

  nextBlock() {
    if (this.currentBlockStart + 5 <= this.lastPage) {
      this.currentBlockStart += 5;
    }
  }

  prevBlock() {
    if (this.currentBlockStart - 5 >= 1) {
      this.currentBlockStart -= 5;
    }
  }


  constructor(private wsdl: AcuerdoComercialService) {
    this.proccess = false;
    this.limit = 5;
    this.page = 1;

  }

  ngOnInit() {
    try {
    

    } catch (error) {

    }
    this.list();
  }

public async list() {
    try {
        this.proccess = true;
        if (!this.search) this.search = '';

        let data: any = await this.wsdl.getCriteria(this.search, this.page, this.limit);
console.log("data",data)
        if (data.code == 200) {
            this.filter.emit(data.data.docs);

            this.page = parseInt(data.data.paginate.page);
            this.lastPage = parseInt(data.data.paginate.lastPage);
            this.nextPage = parseInt(data.data.paginate.nextPage);
            this.prevPage = parseInt(data.data.paginate.prevPage);
            this.count = parseInt(data.data.paginate.count);
        } else {
            this.filter.emit([]);
        }
    } catch (error) {
        console.error(error);
        this.filter.emit([]);
    } finally {
        this.proccess = false;
    }
}


  Filter(event: any) {
    this.search = event.target.value

    this.list();
  }
}







