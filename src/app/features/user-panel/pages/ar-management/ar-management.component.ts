import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableColumn, TableComponent } from '../../../../shared/ui/table/table.component';
import { ButtonComponent } from "../../../../shared/ui/button/button.component";

@Component({
  selector: 'app-ar-management-page',
  standalone: true,
  imports: [CommonModule, TableComponent, ButtonComponent],
  templateUrl: './ar-management.component.html',
})
export class ArManagementComponent {
    loading = false;
  columns: TableColumn[] = [
    {
      header: 'Company',
      type: 'user',
      sortable: true,
      field: 'companyName',
      nameField: 'companyName',
      idField: 'companyCode',
      statusField: 'status',
    },
    {
      header: 'Created Date',
      field: 'createdDate',
      type: 'date',
      sortable: true,
    },
    {
      header: 'Principal AR',
      field: 'principalAr',
      type: 'text',
      sortable: true,
    },
    {
      header: 'Company Email',
      field: 'companyEmail',
      type: 'text',
      sortable: true,
    },
    {
      header: 'Compliance Email',
      field: 'complianceEmail',
      type: 'text',
      sortable: true,
    },
  ];
records = [
  {
    id: 1,
    companyName: 'Orbitfin Leverage',
    companyCode: '#PHX-C001-S001',
    createdDate: '01-09-2025 12:56 PM',
    principalAr: 'David Sharma',
    companyEmail: 'contact@wealthmax.co.uk',
    complianceEmail: 'compliance@wealthmax.co.uk',
    status: 'INACTIVE',
  },
  {
    id: 2,
    companyName: 'Loyalty Financial Services',
    companyCode: '#PHX-C001-S001',
    createdDate: '01-09-2025 12:56 PM',
    principalAr: 'Raghav Sharma',
    companyEmail: 'contact@loyalty.co.uk',
    complianceEmail: 'compliance@loyalty.co.uk',
    status: 'INACTIVE',
  },
  {
    id: 3,
    companyName: 'Prism Financial Solution',
    companyCode: '#PHX-C001-S001',
    createdDate: '01-09-2025 12:56 PM',
    principalAr: 'Aryan Kundal',
    companyEmail: 'contact@prism.co.uk',
    complianceEmail: 'compliance@prism.co.uk',
    status: 'INACTIVE',
  },
  {
    id: 4,
    companyName: 'Goldstar Mortgage',
    companyCode: '#PHX-C001-S001',
    createdDate: '01-09-2025 12:56 PM',
    principalAr: 'Anamika',
    companyEmail: 'contact@goldstar.co.uk',
    complianceEmail: 'compliance@goldstar.co.uk',
    status: 'INACTIVE',
  },
  {
    id: 5,
    companyName: 'Star Financial Advisers',
    companyCode: '#PHX-C001-S001',
    createdDate: '01-09-2025 12:56 PM',
    principalAr: 'Arsh Koul',
    companyEmail: 'contact@star.co.uk',
    complianceEmail: 'compliance@star.co.uk',
    status: 'ACTIVE',
  },
  {
    id: 6,
    companyName: 'Royal Infotech PVT. LTD.',
    companyCode: '#PHX-C001-S001',
    createdDate: '01-09-2025 12:56 PM',
    principalAr: 'Shriya',
    companyEmail: 'contact@royalinfotech.co.uk',
    complianceEmail: 'compliance@royalinfotech.co.uk',
    status: 'ACTIVE',
  },
  {
    id: 7,
    companyName: 'Tech Solutions',
    companyCode: '#PHX-C001-S001',
    createdDate: '01-09-2025 12:56 PM',
    principalAr: 'Mansi',
    companyEmail: 'contact@techsolution.co.uk',
    complianceEmail: 'compliance@techsolution.co.uk',
    status: 'ACTIVE',
  },
];

  onAction(event: { key: string; row: any }): void {
    console.log(event);
  }
}
