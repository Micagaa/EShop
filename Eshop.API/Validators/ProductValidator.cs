using FluentValidation;
using EShop.API.Models;

namespace EShop.API.Validators;

public class ProductValidator : AbstractValidator<Product>
{
    public ProductValidator()
    {
        RuleFor(x => x.Name)
            .NotEmpty().WithMessage("Naziv proizvoda je obavezan")
            .MaximumLength(100).WithMessage("Naziv ne može biti duži od 100 karaktera");

        RuleFor(x => x.Price)
            .GreaterThan(0).WithMessage("Cena mora biti veća od 0");

        RuleFor(x => x.Stock)
            .GreaterThanOrEqualTo(0).WithMessage("Stanje ne može biti negativno");

        RuleFor(x => x.Category)
            .NotEmpty().WithMessage("Kategorija je obavezna");
    }
}