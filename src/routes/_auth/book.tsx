import { createFileRoute } from '@tanstack/react-router';
import BookService from '../../pages/BookService';

export const Route = createFileRoute('/_auth/book')({
    component: BookService
});
