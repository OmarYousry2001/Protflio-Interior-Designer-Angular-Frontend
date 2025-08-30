import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-services',
  imports: [CommonModule, FormsModule],
  templateUrl: './services.html',
  styleUrl: './services.css'
})
export class Services {
 services = [
    {
      title: 'Full Interior Design',
      price: 'From $150/sq ft',
      icon: '🏡',
      description: 'Complete design transformation from concept to completion, including space planning, material selection, and project management.',
      features: [
        'Initial consultation and site survey',
        'Detailed design concepts and 3D renderings',
        'Material and furniture selection',
        'Construction documentation',
        'Project management and installation',
        'Final styling and photography'
      ]
    },
    {
      title: 'Design Consultation',
      price: '$200/hour',
      icon: '💡',
      description: 'Expert guidance and recommendations for your interior design project, perfect for DIY enthusiasts seeking professional advice.',
      features: [
        ' on-site consultation',
        'Personalized design recommendations',
        'Color palette and material suggestions',
        'Shopping list with vendor recommendations',
        'Follow-up support via email',
        'Digital mood board'
      ]
    },
    {
      title: 'Virtual Design',
      price: 'From $75/room',
      icon: '💻',
      description: 'Professional interior design services delivered remotely, perfect for clients anywhere in the world.',
      features: [
        'Virtual room assessment',
        'Custom design plan and layouts',
        '3D visualization and renderings',
        'Shopping lists with direct links',
        'Installation guides and tips',
        'Unlimited revisions'
      ]
    }
  ];

  processSteps = [
    {
      title: 'Discovery',
      description: 'We start with an in-depth consultation to understand your lifestyle, preferences, and project goals.'
    },
    {
      title: 'Concept',
      description: 'I develop initial design concepts with mood boards, color palettes, and spatial layouts.'
    },
    {
      title: 'Design',
      description: 'Detailed design development with 3D renderings, material selections, and technical drawings.'
    },
    {
      title: 'Implementation',
      description: 'Project execution with careful coordination of contractors, vendors, and installation teams.'
    },
    {
      title: 'Completion',
      description: 'Final styling, quality check, and professional photography of your completed space.'
    }
  ];
}
