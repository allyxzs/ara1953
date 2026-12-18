.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1953 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1953 demo
grafico:
	./bin/ara1953 grafico assets/grafico.svg
serve:
	./bin/ara1953 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1953 grafico /tmp/ara1953-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1953-grafico-check.svg
	./bin/ara1953 demo > /dev/null
	./bin/ara1953 plan exemplo/bakery.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
